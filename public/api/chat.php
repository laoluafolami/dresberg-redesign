<?php
// Dresbot transcript endpoint. Accepts JSON:
// { sessionId, page, messages:[{role,text}], contact:{name,email,phone} }
// Upserts one row per chat session so the dashboard shows live conversations.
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
$sessionId = dresberg_str($in['sessionId'] ?? '', 80);
if ($sessionId === '') {
    dresberg_json_out(['ok' => false, 'error' => 'Missing session.'], 422);
}
$page = dresberg_str($in['page'] ?? '', 160);
$contact = is_array($in['contact'] ?? null) ? $in['contact'] : [];

$messages = [];
$userText = '';
foreach ((is_array($in['messages'] ?? null) ? $in['messages'] : []) as $m) {
    if (!is_array($m)) continue;
    $role = ($m['role'] ?? '') === 'user' ? 'user' : 'bot';
    $text = dresberg_text($m['text'] ?? '', 4000);
    if ($text === '') continue;
    $messages[] = ['role' => $role, 'text' => $text];
    if ($role === 'user') {
        $userText .= ' ' . $text;
    }
}
if ($messages === []) {
    dresberg_json_out(['ok' => true, 'saved' => 0]);
}
if (count($messages) > 300) {
    $messages = array_slice($messages, -300);
}

$name = dresberg_str($contact['name'] ?? '', 160);
$email = strtolower(dresberg_str($contact['email'] ?? '', 190));
$phone = dresberg_str($contact['phone'] ?? '', 60);

// Capture contact details the visitor typed in chat.
if (!dresberg_email_ok($email) && preg_match('/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/', $userText, $mm)) {
    $email = strtolower($mm[0]);
}
if ($phone === '' && preg_match('/(\+?\d[\d\s()\-]{7,}\d)/', $userText, $mm)) {
    $candidate = trim($mm[1]);
    if (preg_match_all('/\d/', $candidate) >= 9) {
        $phone = $candidate;
    }
}

try {
    $pdo = dresberg_pdo($cfg);
} catch (Throwable $e) {
    dresberg_json_out(['ok' => false, 'error' => 'Database unavailable.'], 503);
}

$json = json_encode($messages, JSON_UNESCAPED_UNICODE);
$count = count($messages);
$driver = $cfg['db_driver'] ?? 'mysql';

$st = $pdo->prepare('SELECT id, name, email, phone, status, deleted_at FROM dres_chats WHERE session_id = ?');
$st->execute([$sessionId]);
$existing = $st->fetch();

if ($existing) {
    // Never overwrite contact details we already captured with empties.
    $name = $name !== '' ? $name : (string) $existing['name'];
    $email = $email !== '' ? $email : (string) $existing['email'];
    $phone = $phone !== '' ? $phone : (string) $existing['phone'];
    $pdo->prepare('UPDATE dres_chats SET page = ?, name = ?, email = ?, phone = ?, messages = ?, msg_count = ?, updated_at = ' . ($driver === 'sqlite' ? "datetime('now')" : 'NOW()') . ' WHERE id = ?')
        ->execute([$page, $name, $email, $phone, $json, $count, $existing['id']]);
    dresberg_json_out(['ok' => true, 'saved' => $count]);
}

$pdo->prepare('INSERT INTO dres_chats (session_id, page, name, email, phone, messages, msg_count, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    ->execute([$sessionId, $page, $name, $email, $phone, $json, $count, 'new']);

// Notify team when a chat visitor leaves contact details (once, at creation
// they may not have yet — the dashboard new-chat badge still covers it).
dresberg_json_out(['ok' => true, 'saved' => $count]);
