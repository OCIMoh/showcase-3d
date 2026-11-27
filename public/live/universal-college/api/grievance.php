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
    header("Access-Control-Allow-Origin: https://universalcollegepatran.in");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed."]);
    exit;
}

$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid JSON payload."]);
    exit;
}

// Anti-bot honeypot
if (!empty($data['botcheck'])) {
    echo json_encode(["success" => true, "message" => "Docket received."]);
    exit;
}

$fullName       = htmlspecialchars($data['fullName'] ?? 'Anonymous');
$userType       = htmlspecialchars($data['userType'] ?? 'Enrolled Student');
$rollNumber     = htmlspecialchars($data['rollNumber'] ?? 'N/A');
$phone          = htmlspecialchars($data['phone'] ?? 'N/A');
$email          = htmlspecialchars($data['email'] ?? 'N/A');
$committeeId    = htmlspecialchars($data['committeeId'] ?? 'grievance-redressal');
$committeeName  = htmlspecialchars($data['committeeName'] ?? 'Grievance Redressal Committee');
$urgency        = htmlspecialchars($data['urgency'] ?? 'Routine Statutory Review');
$subjectText    = htmlspecialchars($data['subject'] ?? '(No subject provided)');
$description    = htmlspecialchars($data['description'] ?? '');
$isConfidential = !empty($data['isConfidential']) ? 'Yes — Presiding Officer Only' : 'No';
$token          = htmlspecialchars($data['token'] ?? 'N/A');
$submittedAt    = date('d M Y, h:i A');

// Urgency color
$urgencyColors = [
    'Routine Statutory Review' => ['bg' => '#dcfce7', 'color' => '#166534'],
    'Priority Expedited'       => ['bg' => '#fef3c7', 'color' => '#92400e'],
    'Zero-Hour Critical'       => ['bg' => '#fee2e2', 'color' => '#991b1b'],
];
$uc = $urgencyColors[$urgency] ?? ['bg' => '#f1f5f9', 'color' => '#334155'];

$subject = "[$urgency] Grievance Docket $token: $subjectText — $fullName";

$replyToHeader = filter_var($data['email'] ?? '', FILTER_VALIDATE_EMAIL)
    ? "Reply-To: $fullName <" . $data['email'] . ">\r\n"
    : "Reply-To: universalpatran@gmail.com\r\n";

$htmlContent = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#f6f7f8; color:#1e293b; padding:20px; }
    .container { max-width:680px; margin:0 auto; background:#fff; border-radius:12px; overflow:hidden; border:1px solid #e2e8f0; }
    .header { background:#1a1a1a; color:#fff; padding:24px; text-align:center; }
    .header h1 { margin:0 0 6px 0; font-size:20px; font-weight:600; }
    .header p { margin:0; font-size:13px; opacity:0.75; }
    .token-band { background:#064e3b; color:#fff; text-align:center; padding:10px; font-family:monospace; font-size:15px; font-weight:700; letter-spacing:0.1em; }
    .content { padding:24px; }
    .info-table { width:100%; border-collapse:collapse; margin-bottom:20px; }
    .info-table td { padding:9px 12px; border-bottom:1px solid #f1f5f9; font-size:13px; }
    .info-table td.label { font-weight:600; color:#475569; width:38%; }
    .section-title { font-size:13px; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; color:#1a1a1a; margin:20px 0 10px 0; border-bottom:2px solid #1a1a1a; padding-bottom:4px; }
    .urgency-badge { display:inline-block; padding:4px 12px; border-radius:6px; font-size:12px; font-weight:700; background:{$uc['bg']}; color:{$uc['color']}; }
    .message-box { background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:14px 16px; font-size:13px; line-height:1.7; white-space:pre-wrap; }
    .footer { background:#f8fafc; padding:14px; text-align:center; font-size:12px; color:#64748b; border-top:1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class='container'>
    <div class='header'>
      <h1>Universal College Patran</h1>
      <p>Official Grievance Redressal Docket</p>
    </div>
    <div class='token-band'>Docket Token: $token</div>
    <div class='content'>
      <div class='section-title'>Complainant Information</div>
      <table class='info-table'>
        <tr><td class='label'>Full Name:</td><td><strong>$fullName</strong></td></tr>
        <tr><td class='label'>Category:</td><td>$userType</td></tr>
        <tr><td class='label'>Roll / Employee No.:</td><td>$rollNumber</td></tr>
        <tr><td class='label'>Phone:</td><td>$phone</td></tr>
        <tr><td class='label'>Email:</td><td>$email</td></tr>
        <tr><td class='label'>Submitted At:</td><td>$submittedAt</td></tr>
      </table>

      <div class='section-title'>Docket Classification</div>
      <table class='info-table'>
        <tr><td class='label'>Referred Committee:</td><td><strong>$committeeName</strong></td></tr>
        <tr><td class='label'>Urgency Level:</td><td><span class='urgency-badge'>$urgency</span></td></tr>
        <tr><td class='label'>Confidential:</td><td>$isConfidential</td></tr>
        <tr><td class='label'>Subject / Title:</td><td><strong>$subjectText</strong></td></tr>
      </table>

      <div class='section-title'>Detailed Statement</div>
      <div class='message-box'>$description</div>
    </div>
    <div class='footer'>
      Grievance Redressal Cell • Universal College, Patran, Punjab<br>
      Automated submission from universalcollegepatran.in
    </div>
  </div>
</body>
</html>
";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Universal College Grievance Cell <no-reply@universalcollegepatran.in>\r\n";
$headers .= $replyToHeader;
$headers .= "X-Mailer: PHP/" . phpversion();

$sent = @mail($to, $subject, $htmlContent, $headers);

if ($sent) {
    echo json_encode(["success" => true, "message" => "Grievance docket transmitted successfully."]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Unable to dispatch docket. Please contact the office directly."]);
}
