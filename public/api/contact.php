<?php
/**
 * Contact Form Handler — Galagon Solutions LLC
 * Accepts POST from React form and sends email to info@galagonsolutions.com
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://galagonsolutions.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Get JSON body
$input = json_decode(file_get_contents('php://input'), true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request body']);
    exit;
}

// Extract and sanitize
$firstName = htmlspecialchars(trim($input['firstName'] ?? ''), ENT_QUOTES, 'UTF-8');
$lastName  = htmlspecialchars(trim($input['lastName'] ?? ''), ENT_QUOTES, 'UTF-8');
$email     = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone     = htmlspecialchars(trim($input['phone'] ?? ''), ENT_QUOTES, 'UTF-8');
$company   = htmlspecialchars(trim($input['company'] ?? ''), ENT_QUOTES, 'UTF-8');
$practice  = htmlspecialchars(trim($input['practiceArea'] ?? ''), ENT_QUOTES, 'UTF-8');
$message   = htmlspecialchars(trim($input['message'] ?? ''), ENT_QUOTES, 'UTF-8');

// Validate required fields
if (empty($firstName) || empty($lastName) || empty($email) || empty($practice) || empty($message)) {
    http_response_code(422);
    echo json_encode(['error' => 'Please fill in all required fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['error' => 'Please provide a valid email address.']);
    exit;
}

// Rate limiting: max 5 submissions per IP per hour
$rateFile = sys_get_temp_dir() . '/galagon_rate_' . md5($_SERVER['REMOTE_ADDR']);
$rateData = @json_decode(@file_get_contents($rateFile), true) ?: ['count' => 0, 'first' => time()];
if (time() - $rateData['first'] > 3600) {
    $rateData = ['count' => 0, 'first' => time()];
}
if ($rateData['count'] >= 5) {
    http_response_code(429);
    echo json_encode(['error' => 'Too many submissions. Please try again later.']);
    exit;
}
$rateData['count']++;
file_put_contents($rateFile, json_encode($rateData));

// Recipient
$to = 'info@galagonsolutions.com';
$subject = "New Consultation Request — {$firstName} {$lastName}";

// Email body
$body = "========================================\n";
$body .= "  NEW CONSULTATION REQUEST\n";
$body .= "========================================\n\n";
$body .= "Name:    {$firstName} {$lastName}\n";
$body .= "Email:   {$email}\n";
if ($phone) $body .= "Phone:   {$phone}\n";
if ($company) $body .= "Company: {$company}\n";
$body .= "Area:    {$practice}\n";
$body .= "Submitted: " . date('F j, Y \a\t g:i A') . "\n";
$body .= "IP:      {$_SERVER['REMOTE_ADDR']}\n\n";
$body .= "Message:\n";
$body .= "--------\n";
$body .= $message . "\n\n";
$body .= "========================================\n";
$body .= "Galagon Solutions LLC — Contact Form\n";
$body .= "https://galagonsolutions.com\n";

// Headers
$headers = [
    'From' => "Galagon Solutions <info@galagonsolutions.com>",
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'PHP/' . phpversion(),
];

// Send
$mailSent = mail($to, $subject, $body, $headers);

// Log submission
$logFile = __DIR__ . '/contact-log.txt';
$logEntry = date('Y-m-d H:i:s') . " | {$email} | {$firstName} {$lastName} | {$practice} | " . ($mailSent ? 'SENT' : 'FAIL') . "\n";
@file_put_contents($logFile, $logEntry, FILE_APPEND);

if ($mailSent) {
    // Auto-reply to client
    $autoSubject = "Thank you for contacting Galagon Solutions LLC";
    $autoBody = "Dear {$firstName} {$lastName},\n\n";
    $autoBody .= "Thank you for reaching out to Galagon Solutions LLC. We have received your consultation request regarding {$practice}.\n\n";
    $autoBody .= "A member of our team will review your inquiry and contact you within one business day at the email address or phone number you provided.\n\n";
    $autoBody .= "Please note that this email does not establish an attorney-client relationship. Such a relationship is formed only upon execution of a written engagement letter.\n\n";
    $autoBody .= "Warm regards,\n";
    $autoBody .= "Galagon Solutions LLC\n";
    $autoBody .= "407 Lincoln Road, Suite 708\n";
    $autoBody .= "Miami Beach, FL 33139\n";
    $autoBody .= "https://galagonsolutions.com\n";

    $autoHeaders = [
        'From' => "Galagon Solutions <info@galagonsolutions.com>",
        'Content-Type' => 'text/plain; charset=UTF-8',
    ];

    @mail($email, $autoSubject, $autoBody, $autoHeaders);

    echo json_encode(['success' => true, 'message' => 'Your inquiry has been sent. We will contact you within one business day.']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Unable to send your message. Please email us directly at info@galagonsolutions.com.']);
}
