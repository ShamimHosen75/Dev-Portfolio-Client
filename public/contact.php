<?php
/**
 * ============================================================================
 *  Portfolio contact handler — cPanel / shared hosting (PHP 7.4+)
 * ============================================================================
 *  Receives JSON POSTs from the React contact form and emails them with PHP
 *  mail(). Ships in dist/contact.php and lives at public_html/contact.php.
 *
 *  Security:
 *    - POST only, JSON in / JSON out
 *    - Honeypot field ("website") silently drops bots
 *    - Required-field + length + email validation
 *    - Newlines stripped from every header value (header-injection safe)
 *    - Per-IP rate limit using a small file in sys_get_temp_dir()
 * ----------------------------------------------------------------------------
 *  CONFIGURE THESE:
 */
$TO_EMAIL   = 'mashikurr11@gmail.com';      // Where inquiries are delivered
$FROM_EMAIL = 'noreply@ashikur.info';    // Must be a mailbox/domain on THIS server (SPF/DKIM)
$FROM_NAME  = 'ashikur.info Portfolio';
$SUBJECT_PREFIX = '[Portfolio] New inquiry from';
$ALLOWED_ORIGINS = [
    'https://ashikur.info', 'https://www.ashikur.info',
    // http:// kept so the form still works before AutoSSL issues a real certificate
    'http://ashikur.info', 'http://www.ashikur.info',
];

$RATE_LIMIT_MAX     = 5;     // max submissions...
$RATE_LIMIT_WINDOW  = 3600;  // ...per IP per this many seconds
$MIN_SECONDS_BETWEEN = 20;   // minimum gap between two submissions from one IP

/* ----------------------------------------------------------------------------
 *  Want SMTP instead of mail()? (recommended if mail() lands in spam)
 *  1. Upload PHPMailer (https://github.com/PHPMailer/PHPMailer) to
 *     public_html/vendor/phpmailer/ (src/PHPMailer.php, src/SMTP.php, src/Exception.php)
 *  2. Replace the send_mail() body below with:
 *
 *     require __DIR__ . '/vendor/phpmailer/src/Exception.php';
 *     require __DIR__ . '/vendor/phpmailer/src/PHPMailer.php';
 *     require __DIR__ . '/vendor/phpmailer/src/SMTP.php';
 *     $mail = new PHPMailer\PHPMailer\PHPMailer(true);
 *     $mail->isSMTP();
 *     $mail->Host       = 'mail.ashikur.info';     // cPanel > Email Accounts > Connect Devices
 *     $mail->SMTPAuth   = true;
 *     $mail->Username   = 'noreply@ashikur.info';
 *     $mail->Password   = 'YOUR-MAILBOX-PASSWORD';  // keep out of git!
 *     $mail->SMTPSecure = PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
 *     $mail->Port       = 465;
 *     $mail->CharSet    = 'UTF-8';
 *     $mail->setFrom($from, $fromName);
 *     $mail->addAddress($to);
 *     $mail->addReplyTo($replyTo, $replyName);
 *     $mail->Subject = $subject;
 *     $mail->Body    = $body;
 *     return $mail->send();
 * ------------------------------------------------------------------------- */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, bool $ok, string $message): void
{
    http_response_code($status);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Remove CR/LF and other control chars so values can't inject mail headers. */
function clean_header(string $value): string
{
    return trim(preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', $value) ?? '');
}

/** Normalize body text: strip control chars except newlines, trim. */
function clean_text(string $value): string
{
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    return trim(preg_replace('/[\x00-\x09\x0B-\x1F\x7F]+/u', '', $value) ?? '');
}

function str_len(string $s): int
{
    return function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);
}

function send_mail(string $to, string $from, string $fromName, string $replyTo, string $replyName, string $subject, string $body): bool
{
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $encodedFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';
    $encodedReplyName = '=?UTF-8?B?' . base64_encode($replyName) . '?=';

    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        "From: {$encodedFromName} <{$from}>",
        "Reply-To: {$encodedReplyName} <{$replyTo}>",
        'X-Mailer: PHP/' . PHP_VERSION,
    ];

    // -f sets the envelope sender (improves deliverability on cPanel/Exim)
    return mail($to, $encodedSubject, $body, implode("\r\n", $headers), '-f' . $from);
}

/* ---------------------------------------------------------------- Method -- */
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

/* ---------------------------------------------------------------- Origin -- */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array(rtrim($origin, '/'), $ALLOWED_ORIGINS, true)) {
    respond(403, false, 'Origin not allowed.');
}

/* ------------------------------------------------------------------ Body -- */
$raw = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw === false ? '' : $raw, true);
if (!is_array($data)) {
    // Fallback: accept classic form posts too
    $data = $_POST;
}

$field = static function (string $key) use ($data): string {
    return isset($data[$key]) && is_scalar($data[$key]) ? (string) $data[$key] : '';
};

/* -------------------------------------------------------------- Honeypot -- */
if (trim($field('website')) !== '') {
    // Pretend success so bots don't learn anything.
    respond(200, true, 'Thanks! Your message has been received.');
}

/* ------------------------------------------------------------ Validation -- */
$name    = clean_header($field('name'));
$email   = clean_header($field('email'));
$phone   = clean_header($field('phone'));
$city    = clean_header($field('city'));
$message = clean_text($field('message'));

$errors = [];
if (str_len($name) < 2 || str_len($name) > 100) {
    $errors[] = 'Please enter your full name.';
}
if ($email === '' || str_len($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
}
if ($phone !== '' && !preg_match('/^[+()\d\s-]{6,20}$/', $phone)) {
    $errors[] = 'Please enter a valid phone number.';
}
if (str_len($city) > 100) {
    $errors[] = 'City / country is too long.';
}
if (str_len($message) < 10 || str_len($message) > 5000) {
    $errors[] = 'Please enter a message between 10 and 5000 characters.';
}
if ($errors) {
    respond(422, false, $errors[0]);
}

/* ------------------------------------------------------------ Rate limit -- */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR
    . 'portfolio_contact_' . hash('sha256', $ip . '|' . __DIR__) . '.json';
$now = time();
$hits = [];

$fh = @fopen($rateFile, 'c+');
if ($fh !== false) {
    flock($fh, LOCK_EX);
    $stored = json_decode((string) stream_get_contents($fh), true);
    if (is_array($stored)) {
        $hits = array_values(array_filter($stored, static function ($t) use ($now, $RATE_LIMIT_WINDOW) {
            return is_int($t) && ($now - $t) < $RATE_LIMIT_WINDOW;
        }));
    }
    $last = $hits ? max($hits) : 0;
    if (count($hits) >= $RATE_LIMIT_MAX || ($now - $last) < $MIN_SECONDS_BETWEEN) {
        flock($fh, LOCK_UN);
        fclose($fh);
        header('Retry-After: ' . $MIN_SECONDS_BETWEEN);
        respond(429, false, 'Too many messages. Please wait a moment and try again, or email me directly.');
    }
    $hits[] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($hits));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
}

/* ------------------------------------------------------------------ Send -- */
$subject = "{$SUBJECT_PREFIX} {$name}";
$body = implode("\n", [
    'New portfolio inquiry',
    str_repeat('=', 40),
    "Name:     {$name}",
    "Email:    {$email}",
    'Phone:    ' . ($phone !== '' ? $phone : '—'),
    'Location: ' . ($city !== '' ? $city : '—'),
    '',
    'Message:',
    str_repeat('-', 40),
    $message,
    str_repeat('-', 40),
    '',
    'Sent: ' . gmdate('Y-m-d H:i:s') . ' UTC',
    "IP:   {$ip}",
]);

$sent = send_mail(
    clean_header($TO_EMAIL),
    clean_header($FROM_EMAIL),
    clean_header($FROM_NAME),
    $email,
    $name,
    $subject,
    $body
);

if (!$sent) {
    error_log('[contact.php] mail() failed for submission from ' . $ip);
    respond(500, false, 'Sorry, the message could not be sent right now. Please email me directly.');
}

respond(200, true, 'Your message has been received. I will reply soon.');
