<?php
session_start();

if ($_POST['captcha'] != $_SESSION['captcha']) {
    http_response_code(400);
    echo "Invalid captcha";
    exit;
}

$required = ['fullName','email','phone','designation','department','experience','location'];
foreach ($required as $field) {
    if (empty($_POST[$field])) {
        http_response_code(400);
        exit("Missing field");
    }
}

$to = "bhargaviprabhakar.bp@gmail.com";
$subject = "Job Application - " . $_POST['jobTitle'];

$message = "
Name: {$_POST['fullName']}
Email: {$_POST['email']}
Phone: {$_POST['phone']}
Designation: {$_POST['designation']}
Department: {$_POST['department']}
Experience: {$_POST['experience']}
Location: {$_POST['location']}

Message:
{$_POST['message']}
";

$boundary = md5(time());
$headers = "From: {$_POST['email']}\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"";

$body = "--$boundary\r\n";
$body .= "Content-Type: text/plain\r\n\r\n$message\r\n";

if (!empty($_FILES['resume']['tmp_name'])) {
    $file = chunk_split(base64_encode(
        file_get_contents($_FILES['resume']['tmp_name'])
    ));

    $body .= "--$boundary\r\n";
    $body .= "Content-Type: application/octet-stream; name=\"{$_FILES['resume']['name']}\"\r\n";
    $body .= "Content-Disposition: attachment; filename=\"{$_FILES['resume']['name']}\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n$file\r\n";
}

$body .= "--$boundary--";

mail($to, $subject, $body, $headers);

echo "success";

// contuct form

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Collect POST data
    $fullName = $_POST['fullName'] ?? '';
    $organization = $_POST['organization'] ?? '';
    $email = $_POST['email'] ?? '';
    $country = $_POST['country'] ?? '';
    $state = $_POST['state'] ?? '';
    $phone = $_POST['phone'] ?? '';
    $message = $_POST['message'] ?? '';

    // Simple server-side validation
    if (empty($fullName) || empty($organization) || empty($email) || empty($country) || empty($phone)) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => 'Required fields missing']);
        exit;
    }

    // Recipient email
    $to = "sales@sparksci.in";

    // Email subject and body
    $subject = "New Inquiry from Contact Form";
    $body = "
    Name: $fullName\n
    Organization: $organization\n
    Email: $email\n
    Phone: $phone\n
    Country: $country\n
    State: $state\n
    Message: $message\n
    ";

    // Headers
    $headers = "From: $email" . "\r\n" .
               "Reply-To: $email" . "\r\n" .
               "Content-Type: text/plain; charset=UTF-8";

    // Send email
    if (mail($to, $subject, $body, $headers)) {
        echo json_encode(['status' => 'success']);
    } else {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Failed to send email']);
    }
} else {
    http_response_code(405);
    echo "Method Not Allowed";
}
?>
