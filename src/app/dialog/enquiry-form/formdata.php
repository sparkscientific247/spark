<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

$name    = $data['name'] ?? '';
$email   = $data['email'] ?? '';
$phone   = $data['phone'] ?? '';
$company = $data['company'] ?? '';
$city    = $data['city'] ?? '';
$product = $data['product'] ?? '';
$message = $data['message'] ?? '';

$to = "sales@sparksci.in";
$subject = "New Enquiry - $product";

$body = "
Name: $name
Email: $email
Phone: $phone
Company: $company
City: $city
Product: $product

Message:
$message
";

$headers = "From: $email";

if (mail($to, $subject, $body, $headers)) {
  echo json_encode([
    "status" => "success",
    "message" => "Enquiry sent successfully"
  ]);
} else {
  echo json_encode([
    "status" => "error",
    "message" => "Mail sending failed"
  ]);
}
