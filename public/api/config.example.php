<?php
// Example configuration. Normally you never edit this by hand:
// visit /admin/ once and the setup wizard writes config.php for you.
// Keep the real config.php private — .htaccess denies direct web access to it.
if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
    http_response_code(404);
    exit;
}
return [
    'db_driver' => 'mysql',          // 'mysql' on Hostinger, 'sqlite' for local tests
    'db_host'   => 'localhost',
    'db_name'   => 'u123456789_dresberg',
    'db_user'   => 'u123456789_dresberg',
    'db_pass'   => 'change-me',
    'from_email'    => 'website@dresberg-global.com',
    'notify_emails' => 'info@dresberg-global.com, sales@dresberg-global.com',
    'admin_password' => 'change-me-please',
];
