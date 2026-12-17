<?php
// Shared helpers for the Dresberg form/chat backend.
// Runs on any standard PHP hosting (Hostinger shared plans included).
declare(strict_types=1);

function dresberg_config(): ?array
{
    $file = __DIR__ . '/config.php';
    if (!is_file($file)) {
        return null;
    }
    $cfg = require $file;
    return is_array($cfg) ? $cfg : null;
}

function dresberg_pdo(array $cfg): PDO
{
    $driver = $cfg['db_driver'] ?? 'mysql';
    if ($driver === 'sqlite') {
        $path = $cfg['db_sqlite_path'] ?? (__DIR__ . '/data.sqlite3');
        $dir = dirname($path);
        if (!is_dir($dir)) {
            mkdir($dir, 0775, true);
        }
        $pdo = new PDO('sqlite:' . $path, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $pdo->exec('PRAGMA journal_mode=WAL');
    } else {
        $dsn = sprintf(
            'mysql:host=%s;dbname=%s;charset=utf8mb4',
            $cfg['db_host'] ?? 'localhost',
            $cfg['db_name'] ?? ''
        );
        $pdo = new PDO($dsn, $cfg['db_user'] ?? '', $cfg['db_pass'] ?? '', [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    }
    dresberg_create_tables($pdo, $driver);
    return $pdo;
}

function dresberg_create_tables(PDO $pdo, string $driver): void
{
    $auto = $driver === 'sqlite' ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
    $text = $driver === 'sqlite' ? 'TEXT' : 'TEXT';
    $dt = $driver === 'sqlite' ? 'TEXT' : 'DATETIME';
    $now = $driver === 'sqlite' ? "datetime('now')" : 'CURRENT_TIMESTAMP';

    $pdo->exec("CREATE TABLE IF NOT EXISTS dres_settings (
        k VARCHAR(80) PRIMARY KEY,
        v TEXT
    )");
    $pdo->exec("CREATE TABLE IF NOT EXISTS dres_submissions (
        id $auto,
        ref VARCHAR(20) DEFAULT '',
        type VARCHAR(40) DEFAULT 'contact',
        name VARCHAR(160) DEFAULT '',
        email VARCHAR(190) DEFAULT '',
        phone VARCHAR(60) DEFAULT '',
        subject VARCHAR(220) DEFAULT '',
        message TEXT,
        extra TEXT,
        source VARCHAR(120) DEFAULT '',
        ip VARCHAR(64) DEFAULT '',
        ua VARCHAR(240) DEFAULT '',
        status VARCHAR(24) DEFAULT 'new',
        notes TEXT,
        deleted_at DATETIME NULL,
        created_at $dt DEFAULT ($now),
        updated_at $dt DEFAULT ($now)
    )");
    // SQLite has no index-on-nullable quirk; expressions above keep both drivers happy.
    $pdo->exec("CREATE TABLE IF NOT EXISTS dres_chats (
        id $auto,
        session_id VARCHAR(80) NOT NULL UNIQUE,
        page VARCHAR(160) DEFAULT '',
        name VARCHAR(160) DEFAULT '',
        email VARCHAR(190) DEFAULT '',
        phone VARCHAR(60) DEFAULT '',
        messages TEXT,
        msg_count INT DEFAULT 0,
        status VARCHAR(24) DEFAULT 'new',
        notes TEXT,
        deleted_at DATETIME NULL,
        created_at $dt DEFAULT ($now),
        updated_at $dt DEFAULT ($now)
    )");
    $pdo->exec("CREATE INDEX IF NOT EXISTS idx_sub_status ON dres_submissions(status)");
    $pdo->exec("CREATE INDEX IF NOT EXISTS idx_sub_created ON dres_submissions(created_at)");
    $pdo->exec("CREATE INDEX IF NOT EXISTS idx_sub_deleted ON dres_submissions(deleted_at)");
    $pdo->exec("CREATE INDEX IF NOT EXISTS idx_chat_created ON dres_chats(created_at)");
}

/**
 * Human-readable label for a key stored in dres_submissions.extra.
 * Unknown keys fall back to a spaced, capitalised form of the raw key.
 */
function dresberg_extra_label(string $key): string
{
    static $labels = [
        'position' => 'Position applied for',
        'experience' => 'Years of experience',
        'coverLetter' => 'Cover letter',
        'resume' => 'Resume link (Google Drive / PDF URL)',
        'destination' => 'Destination',
        'month' => 'Travel month',
        'travellers' => 'Travellers',
        'service' => 'Service of interest',
        'organisation' => 'Organisation',
        'country' => 'Country',
        'orgType' => 'Organisation type',
        'interest' => 'Partnership area',
        'model' => 'Preferred partnership model',
        'extra' => 'Additional information',
    ];
    if (isset($labels[$key])) {
        return $labels[$key];
    }
    $spaced = preg_replace('/(?<=[a-z0-9])([A-Z])/', ' $1', $key) ?? $key;
    return ucfirst(str_replace('_', ' ', $spaced));
}

function dresberg_setting(PDO $pdo, string $key, string $default = ''): string
{
    $st = $pdo->prepare('SELECT v FROM dres_settings WHERE k = ?');
    $st->execute([$key]);
    $row = $st->fetch();
    return $row ? (string) $row['v'] : $default;
}

function dresberg_set_setting(PDO $pdo, string $key, string $value): void
{
    // Upsert syntax differs: MySQL uses ON DUPLICATE KEY, SQLite uses OR REPLACE.
    // (Branch before prepare() — with ERRMODE_EXCEPTION, a bad prepare throws.)
    $driver = (string) $pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
    if ($driver === 'sqlite') {
        $st = $pdo->prepare('INSERT OR REPLACE INTO dres_settings (k, v) VALUES (?, ?)');
    } else {
        $st = $pdo->prepare('INSERT INTO dres_settings (k, v) VALUES (?, ?)
            ON DUPLICATE KEY UPDATE v = VALUES(v)');
    }
    $st->execute([$key, $value]);
}

function dresberg_json_out(array $data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function dresberg_input(): array
{
    $raw = file_get_contents('php://input') ?: '';
    if ($raw !== '') {
        $j = json_decode($raw, true);
        if (is_array($j)) {
            return $j;
        }
    }
    return array_merge($_POST, $_GET);
}

function dresberg_str($v, int $max = 4000): string
{
    if (!is_string($v) && !is_numeric($v)) {
        return '';
    }
    $s = trim((string) $v);
    $s = preg_replace('/\s+/', ' ', $s) ?? $s;
    if (mb_strlen($s) > $max) {
        $s = mb_substr($s, 0, $max);
    }
    return $s;
}

function dresberg_text($v, int $max = 8000): string
{
    if (!is_string($v) && !is_numeric($v)) {
        return '';
    }
    $s = trim((string) $v);
    $s = preg_replace("/[\r\n]{3,}/", "\n\n", $s) ?? $s;
    if (mb_strlen($s) > $max) {
        $s = mb_substr($s, 0, $max);
    }
    return $s;
}

function dresberg_email_ok(string $email): bool
{
    return $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false && strlen($email) <= 190;
}

function dresberg_client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    return is_string($ip) ? substr($ip, 0, 64) : '';
}

function dresberg_mail(array $cfg, PDO $pdo, string $to, string $subject, string $body, string $replyTo = ''): bool
{
    $from = dresberg_setting($pdo, 'from_email', (string) ($cfg['from_email'] ?? ''));
    if ($from === '' || !dresberg_email_ok($from) || !str_ends_with(strtolower($from), '@dresbergglobal.com')) {
        // Deliverability: auto-replies must come from the real domain so SPF/DKIM/DMARC align.
        $fallback = (string) ($cfg['from_email'] ?? '');
        $from = (dresberg_email_ok($fallback) && str_ends_with(strtolower($fallback), '@dresbergglobal.com'))
            ? $fallback
            : 'no-reply@dresbergglobal.com';
    }
    $fromName = dresberg_setting($pdo, 'from_name', 'Dresberg Global Limited');
    $safeName = preg_replace('/[\r\n"<>]+/', ' ', $fromName) ?? 'Dresberg Global Limited';
    $fromDomain = substr(strrchr($from, '@') ?: '@dresbergglobal.com', 1);
    $headers = [
        'From: "' . $safeName . '" <' . $from . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=utf-8',
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . $fromDomain . '>',
    ];
    if ($replyTo !== '' && dresberg_email_ok($replyTo)) {
        $headers[] = 'Reply-To: ' . $replyTo;
    }
    $safeSubject = preg_replace('/[\r\n]+/', ' ', $subject) ?? $subject;

    // Preferred path: authenticated SMTP through the real mailbox. Hostinger then
    // DKIM-signs with hostingermail1._domainkey, so SPF+DKIM+DMARC all pass and
    // messages land in the inbox instead of junk. Falls back to mail() if unset/fails.
    $smtpPass = dresberg_setting($pdo, 'smtp_pass', '');
    if ($smtpPass !== '') {
        try {
            require_once __DIR__ . '/lib/phpmailer/Exception.php';
            require_once __DIR__ . '/lib/phpmailer/SMTP.php';
            require_once __DIR__ . '/lib/phpmailer/PHPMailer.php';
            $m = new \PHPMailer\PHPMailer\PHPMailer(true);
            $m->isSMTP();
            $m->Host = dresberg_setting($pdo, 'smtp_host', 'mail.hostinger.com') ?: 'mail.hostinger.com';
            $port = (int) dresberg_setting($pdo, 'smtp_port', '465');
            $m->Port = $port > 0 ? $port : 465;
            $secure = strtolower(dresberg_setting($pdo, 'smtp_secure', 'ssl'));
            $m->SMTPSecure = $secure === 'tls'
                ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS
                : ($secure === 'ssl' ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS : '');
            $m->SMTPAuth = true;
            $m->Username = dresberg_setting($pdo, 'smtp_user', $from) ?: $from;
            $m->Password = $smtpPass;
            $m->Timeout = 20;
            $m->CharSet = 'UTF-8';
            $m->setFrom($from, $safeName);
            $m->addAddress($to);
            if ($replyTo !== '' && dresberg_email_ok($replyTo)) {
                $m->addReplyTo($replyTo);
            }
            $m->Subject = $safeSubject;
            $m->Body = $body;
            $m->send();
            return true;
        } catch (\Throwable $e) {
            error_log('dresberg_mail SMTP failed, falling back to mail(): ' . $e->getMessage());
        }
    }

    // Envelope sender (-f) aligned to the From domain so SPF passes on the Return-Path too.
    $params = preg_match('/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/', $from) ? '-f' . $from : '';
    return @mail($to, $safeSubject, $body, implode("\r\n", $headers), $params);
}

function dresberg_session_start(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    session_name('DRESADMIN');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
    ]);
    session_start();
}
