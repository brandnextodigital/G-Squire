<?php
ini_set('display_errors', 0);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw, true);

if (!is_array($payload) || empty($payload)) {
    $payload = $_POST;
}

if (empty($payload)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Empty payload']);
    exit;
}

$SF_URL = 'https://gsquaregroup.my.salesforce-sites.com/services/apexrest/LeadGenerate';

if (!function_exists('curl_init')) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'PHP curl extension is not installed']);
    exit;
}

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL            => $SF_URL,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING       => '',
    CURLOPT_MAXREDIRS      => 10,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT        => 10,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_HTTP_VERSION   => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST  => 'POST',
    CURLOPT_POSTFIELDS     => json_encode($payload),
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
]);

$sfdc_response = curl_exec($curl);
$curl_error    = curl_error($curl);
$http_code     = (int)curl_getinfo($curl, CURLINFO_HTTP_CODE);
curl_close($curl);

if ($curl_error) {
    http_response_code(502);
    echo json_encode([
        'success' => false,
        'error' => $curl_error,
        'httpCode' => $http_code
    ]);
    exit;
}

$decoded = json_decode($sfdc_response, true);
if (isset($decoded['Status'])) {
    $sf_ok = ($decoded['Status'] === 'Success');
} else {
    $sf_ok = ($http_code >= 200 && $http_code < 300);
}

echo json_encode([
    'success' => $sf_ok,
    'httpCode' => $http_code,
    'salesforceResponse' => $decoded ?: $sfdc_response
]);
