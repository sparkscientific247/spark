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
