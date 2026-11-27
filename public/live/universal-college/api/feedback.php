<?php


$PRODUCTION_EMAIL = "universalpatran@gmail.com";

$to = $PRODUCTION_EMAIL;

$allowedOrigins = [
    "https://universalcollegepatran.in",
    "https://www.universalcollegepatran.in",
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    // Default safe fallback for same-origin browser requests
    header("Access-Control-Allow-Origin: https://universalcollegepatran.in");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept");
header("Content-Type: application/json; charset=UTF-8");

// Handle CORS Preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Ensure POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "success" => false, 
        "message" => "Method not allowed. Only POST is accepted."
    ]);
    exit;
}

// Read raw JSON input
$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

if (!$data) {
    http_response_code(400);
    echo json_encode([
        "success" => false, 
        "message" => "Invalid or empty JSON payload."
    ]);
    exit;
}

// Anti-bot honeypot check
if (!empty($data['botcheck'])) {
    echo json_encode([
        "success" => true, 
        "message" => "Feedback received successfully."
    ]);
    exit;
}

// Extract variables safely
$personaLabel    = htmlspecialchars($data['personaLabel'] ?? 'Stakeholder');
$personaKey      = htmlspecialchars($data['personaKey'] ?? 'general');
$name            = htmlspecialchars($data['name'] ?? 'Anonymous');
$date            = htmlspecialchars($data['date'] ?? date('Y-m-d'));
$session         = htmlspecialchars($data['academicSession'] ?? '2025–26');
$rollNumber      = htmlspecialchars($data['rollNumber'] ?? 'N/A');
$programme       = htmlspecialchars($data['programme'] ?? 'N/A');
$department      = htmlspecialchars($data['department'] ?? 'N/A');
$semester        = htmlspecialchars($data['semester'] ?? 'N/A');
$ratings         = $data['ratings'] ?? [];

$subject = "Curriculum Feedback ($personaLabel): $name - Universal College";

// Build HTML email message
$htmlContent = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f6f7f8; color: #1e293b; padding: 20px; }
    .container { max-width: 680px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e2e8f0; }
    .header { background: #064e3b; color: #ffffff; padding: 24px; text-align: center; }
    .header h1 { margin: 0 0 6px 0; font-size: 20px; font-weight: 600; }
    .header p { margin: 0; font-size: 13px; opacity: 0.9; }
    .content { padding: 24px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .info-table td { padding: 8px 12px; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
    .info-table td.label { font-weight: 600; color: #475569; width: 35%; }
    .section-title { font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #064e3b; margin: 20px 0 10px 0; border-bottom: 2px solid #064e3b; padding-bottom: 4px; }
    .ratings-table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .ratings-table th { background: #f8fafc; text-align: left; padding: 10px 12px; border-bottom: 2px solid #cbd5e1; color: #334155; }
    .ratings-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
    .rating-badge { display: inline-block; padding: 3px 8px; border-radius: 6px; font-weight: 600; font-size: 11px; }
    .rating-Excellent { background: #dcfce7; color: #166534; }
    .rating-Good { background: #e0f2fe; color: #075985; }
    .rating-Average { background: #fef3c7; color: #92400e; }
    .rating-Poor { background: #fee2e2; color: #991b1b; }
    .footer { background: #f8fafc; padding: 16px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <h1>Universal College Patran</h1>
      <p>Curriculum Feedback Proforma — $personaLabel</p>
    </div>
    <div class='content'>
      <div class='section-title'>Respondent Information</div>
      <table class='info-table'>
        <tr><td class='label'>Stakeholder Category:</td><td><strong>$personaLabel</strong></td></tr>
        <tr><td class='label'>Academic Session:</td><td>$session</td></tr>
        <tr><td class='label'>Full Name:</td><td>$name</td></tr>
        <tr><td class='label'>Date of Submission:</td><td>$date</td></tr>
";

if ($personaKey === 'students') {
    $htmlContent .= "
        <tr><td class='label'>Roll Number:</td><td>$rollNumber</td></tr>
        <tr><td class='label'>Programme / Degree:</td><td>$programme</td></tr>
        <tr><td class='label'>Department:</td><td>$department</td></tr>
        <tr><td class='label'>Semester / Class:</td><td>$semester</td></tr>
    ";
}

$htmlContent .= "
      </table>

      <div class='section-title'>Curriculum Evaluation Ratings</div>
      <table class='ratings-table'>
        <thead>
          <tr>
            <th style='width: 30px;'>#</th>
            <th>Parameter / Question</th>
            <th style='width: 100px; text-align: center;'>Rating</th>
          </tr>
        </thead>
        <tbody>
";

$idx = 1;
foreach ($ratings as $item) {
    $q = htmlspecialchars($item['question'] ?? 'Question');
    $r = htmlspecialchars($item['rating'] ?? 'Not answered');
    $badgeClass = 'rating-' . str_replace(' ', '', $r);
    $htmlContent .= "
          <tr>
            <td style='color: #94a3b8;'>$idx</td>
            <td>$q</td>
            <td style='text-align: center;'><span class='rating-badge $badgeClass'>$r</span></td>
          </tr>
    ";
    $idx++;
}

$htmlContent .= "
        </tbody>
      </table>
    </div>
    <div class='footer'>
      Internal Quality Assurance Cell (IQAC) • Universal College, Patran, Punjab<br>
      Automated submission from universalcollegepatran.in
    </div>
  </div>
</body>
</html>
";

// Email headers for HTML delivery
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Universal College IQAC <no-reply@universalcollegepatran.in>\r\n";
$headers .= "Reply-To: no-reply@universalcollegepatran.in\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
$sent = @mail($to, $subject, $htmlContent, $headers);

if ($sent) {
    echo json_encode([
        "success" => true,
        "message" => "Feedback successfully submitted and delivered."
    ]);
} else {
    // If native mail() fails (e.g. host configuration issue), return helpful error
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to dispatch email from Hostinger PHP mailer. Please check mail server settings."
    ]);
}
