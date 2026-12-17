<?php
// Public form endpoint. Accepts JSON:
// { type, fields:{...}, source, startedAt, website(honeypot) }
// Types: contact | careers | newsletter | tourism | quote
declare(strict_types=1);
require __DIR__ . '/lib.php';

$cfg = dresberg_config();
if ($cfg === null) {
    dresberg_json_out(['ok' => false, 'error' => 'Backend not installed yet.'], 503);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    dresberg_json_out(['ok' => false, 'error' => 'POST required'], 405);
}

$in = dresberg_input();
$type = dresberg_str($in['type'] ?? 'contact', 40);
$allowed = ['contact', 'careers', 'newsletter', 'tourism', 'quote', 'partnership'];
if (!in_array($type, $allowed, true)) {
    $type = 'contact';
}
$fields = is_array($in['fields'] ?? null) ? $in['fields'] : [];
$source = dresberg_str($in['source'] ?? '', 120);

// Honeypot: real humans never fill the hidden "website" field.
$isBot = dresberg_str($in['website'] ?? '', 50) !== '';
// Time trap: forms submitted in under 2.5s are almost certainly bots.
$startedAt = isset($in['startedAt']) ? (int) $in['startedAt'] : 0;
if ($startedAt > 0 && (time() * 1000 - $startedAt) < 2500) {
    $isBot = true;
}

$name = dresberg_str($fields['name'] ?? '', 160);
$email = strtolower(dresberg_str($fields['email'] ?? '', 190));
$phone = dresberg_str($fields['phone'] ?? '', 60);
$subject = dresberg_str($fields['subject'] ?? '', 220);
$message = dresberg_text($fields['message'] ?? '', 8000);

if ($type === 'newsletter') {
    if (!dresberg_email_ok($email)) {
        dresberg_json_out(['ok' => false, 'error' => 'Please enter a valid email address.'], 422);
    }
} elseif ($type === 'tourism') {
    // Tourism "Book now" opens WhatsApp too, so name/email are optional here —
    // the visitor's details arrive in the WhatsApp chat. Still store the enquiry.
    if (($email !== '' && !dresberg_email_ok($email)) || ($name !== '' && $email === '' && $phone === '')) {
        dresberg_json_out(['ok' => false, 'error' => 'Please add a valid email or phone so we can reply.'], 422);
    }
} else {
    if ($name === '' || !dresberg_email_ok($email)) {
        dresberg_json_out(['ok' => false, 'error' => 'Please add your name and a valid email.'], 422);
    }
    if ($type === 'contact' && mb_strlen($message) < 10) {
        dresberg_json_out(['ok' => false, 'error' => 'Please tell us a little more (at least 10 characters).'], 422);
    }
    if ($type === 'careers' && dresberg_str($fields['position'] ?? '', 160) === '') {
        dresberg_json_out(['ok' => false, 'error' => 'Please select a position.'], 422);
    }
}

// Keep every submitted field (positions, destinations, dates…) in extra JSON.
$extra = [];
foreach ($fields as $k => $v) {
    if (is_string($k) && is_scalar($v)) {
        $extra[$k] = dresberg_text($v, 2000);
    }
}
if ($type === 'tourism' && $subject === '') {
    $bits = [];
    foreach (['destination', 'month', 'travellers'] as $k) {
        if (!empty($extra[$k])) {
            $bits[] = $extra[$k];
        }
    }
    $subject = trim(implode(' · ', $bits));
    if ($message === '') {
        $message = 'Tourism enquiry' . ($subject !== '' ? ': ' . $subject : '') . '.';
    }
}
if ($type === 'careers') {
    if ($subject === '') {
        $subject = $extra['position'] ?? '';
    }
    // The cover letter is the application's main message: keep it in `message`
    // too so the inbox preview, search, CSV and notification email all show it.
    if ($message === '' && !empty($extra['coverLetter'])) {
        $message = $extra['coverLetter'];
    }
}

try {
    $pdo = dresberg_pdo($cfg);
} catch (Throwable $e) {
    dresberg_json_out(['ok' => false, 'error' => 'Database unavailable.'], 503);
}

// Light rate limit: max 10 submissions per IP per 10 minutes (bots get fake-ok).
$ip = dresberg_client_ip();
$st = $pdo->prepare("SELECT COUNT(*) c FROM dres_submissions WHERE ip = ? AND created_at > datetime('now','-10 minutes')");
try {
    $st->execute([$ip]);
    $recent = (int) ($st->fetch()['c'] ?? 0);
} catch (Throwable $e) {
    $st = $pdo->prepare("SELECT COUNT(*) c FROM dres_submissions WHERE ip = ? AND created_at > DATE_SUB(NOW(), INTERVAL 10 MINUTE)");
    $st->execute([$ip]);
    $recent = (int) ($st->fetch()['c'] ?? 0);
}
if ($recent >= 10) {
    $isBot = true;
}

$status = $isBot ? 'spam' : 'new';
$ua = dresberg_str($_SERVER['HTTP_USER_AGENT'] ?? '', 240);

$st = $pdo->prepare('INSERT INTO dres_submissions
    (type, name, email, phone, subject, message, extra, source, ip, ua, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
$st->execute([
    $type, $name, $email, $phone, $subject, $message,
    json_encode($extra, JSON_UNESCAPED_UNICODE),
    $source, $ip, $ua, $status,
]);
$id = (int) $pdo->lastInsertId();
$ref = 'DRB-' . date('Y') . '-' . str_pad((string) $id, 6, '0', STR_PAD_LEFT);
$pdo->prepare('UPDATE dres_submissions SET ref = ? WHERE id = ?')->execute([$ref, $id]);

if (!$isBot) {
    $typeLabel = [
        'contact' => 'Website contact form',
        'careers' => 'Job application',
        'newsletter' => 'Newsletter signup',
        'tourism' => 'Tourism enquiry',
        'quote' => 'Quote request',
        'partnership' => 'Partnership enquiry',
    ][$type] ?? 'Website form';

    $notifyTo = dresberg_setting($pdo, 'notify_emails', (string) ($cfg['notify_emails'] ?? ''));
    $notifyOn = dresberg_setting($pdo, 'notify_enabled', '1') !== '0';
    if ($notifyOn && $notifyTo !== '') {
        $lines = [
            "New $typeLabel submission on the Dresberg website.",
            "Reference: $ref",
            '',
        ];
        if ($name !== '') $lines[] = "Name: $name";
        if ($email !== '') $lines[] = "Email: $email";
        if ($phone !== '') $lines[] = "Phone: $phone";
        if ($subject !== '') $lines[] = "Subject: $subject";
        if ($message !== '') { $lines[] = ''; $lines[] = $message; }
        foreach ($extra as $k => $v) {
            if (in_array($k, ['name', 'email', 'phone', 'subject', 'message'], true)) continue;
            if ($k === 'position' && $v === $subject) continue;
            if ($k === 'coverLetter' && $v === $message) continue;
            if ($v !== '') $lines[] = dresberg_extra_label($k) . ": $v";
        }
        $lines[] = '';
        $lines[] = 'Manage it in the dashboard: /admin/';
        $body = implode("\n", $lines);
        foreach (array_filter(array_map('trim', explode(',', $notifyTo))) as $addr) {
            if (dresberg_email_ok($addr)) {
                dresberg_mail($cfg, $pdo, $addr, "[$ref] New $typeLabel" . ($subject !== '' ? " — $subject" : ''), $body, $email);
            }
        }
    }

    // Auto-reply to the visitor (never for newsletter duplicates is fine too).
    $autoOn = dresberg_setting($pdo, 'autoreply_enabled', '1') !== '0';
    if ($autoOn && dresberg_email_ok($email)) {
        $tplSubject = dresberg_setting($pdo, 'autoreply_subject', 'We received your message — {ref} | Dresberg');
        $tplBody = dresberg_setting($pdo, 'autoreply_body', '');
        if ($tplBody === '') {
            $tplBody = "Hello {name},\n\nThank you for contacting Dresberg Global Limited. Your reference is {ref} and a member of our team will reply within one business day (Mon–Fri, 9:00 AM – 5:00 PM WAT).\n\nNeed us sooner? WhatsApp us on +234 707 899 8979.\n\n— Dresberg Global Limited";
        }
        $repl = ['{name}' => $name !== '' ? $name : 'there', '{ref}' => $ref, '{type}' => $typeLabel];
        dresberg_mail($cfg, $pdo, $email, strtr($tplSubject, $repl), strtr($tplBody, $repl));
    }
}

dresberg_json_out(['ok' => true, 'ref' => $ref, 'id' => $id]);
