<?php
ini_set('display_errors', 0);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

// ---------- SMTP ALERT CONFIG ----------
$SMTP_HOST = 'smtp.gmail.com';
$SMTP_PORT = 465; // SSL
$SMTP_USER = 'nextodeveloper60@gmail.com';
$SMTP_PASS = 'lcaowxteophrrkqq';
$ALERT_TO  = 'mathavan.codes@gmail.com';

/**
 * Sends an email via Gmail SMTP over SSL (no external libraries required).
 */
function sendSmtpAlert($host, $port, $user, $pass, $to, $subject, $body) {
    $errno = 0;
    $errstr = '';
    $fp = @stream_socket_client("ssl://{$host}:{$port}", $errno, $errstr, 10);
    if (!$fp) {
        return ['sent' => false, 'error' => "SMTP connect failed: $errstr ($errno)"];
    }

    stream_set_timeout($fp, 10);

    $read = function () use ($fp) {
        $resp = '';
        while ($line = fgets($fp, 515)) {
            $resp .= $line;
            if (substr($line, 3, 1) === ' ') break;
        }
        return $resp;
    };

    $cmd = function ($command, $expectPrefix) use ($fp, $read) {
        if ($command !== null) {
            fwrite($fp, $command . "\r\n");
        }
        $resp = $read();
        if (strpos($resp, (string)$expectPrefix) !== 0) {
            return ['ok' => false, 'resp' => trim($resp)];
        }
        return ['ok' => true, 'resp' => trim($resp)];
    };

    $checks = [
        $cmd(null, '220'),
        $cmd('EHLO ' . ($_SERVER['HTTP_HOST'] ?? 'localhost'), '250'),
        $cmd('AUTH LOGIN', '334'),
        $cmd(base64_encode($user), '334'),
        $cmd(base64_encode($pass), '235'),
        $cmd("MAIL FROM:<{$user}>", '250'),
        $cmd("RCPT TO:<{$to}>", '250'),
        $cmd('DATA', '354'),
    ];

    foreach ($checks as $c) {
        if (!$c['ok']) {
            fclose($fp);
            return ['sent' => false, 'error' => 'SMTP error: ' . $c['resp']];
        }
    }

    $headers = [
        "From: G Square Lead Alert <{$user}>",
        "To: <{$to}>",
        "Subject: {$subject}",
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8"
    ];

    $message = implode("\r\n", $headers) . "\r\n\r\n" . $body . "\r\n.";
    $dataRes = $cmd($message, '250');
    $cmd('QUIT', '221');
    fclose($fp);

    if (!$dataRes['ok']) {
        return ['sent' => false, 'error' => 'SMTP DATA failed: ' . $dataRes['resp']];
    }

    return ['sent' => true];
}

function buildAlertBody($reason, $httpCode, $sfResp, $payload) {
    $project = $payload['Interested_Project__c'] ?? 'Unknown Project';
    $name = trim(($payload['FirstName'] ?? '') . ' ' . ($payload['LastName'] ?? ''));
    $phone = ($payload['Country_Code__c'] ?? '91') . ' ' . ($payload['Phone__c'] ?? 'N/A');
    $time = date('Y-m-d H:i:s T');

    return "G Square Lead Submission Failed\n"
        . "========================================\n"
        . "Time: {$time}\n"
        . "Project: {$project}\n"
        . "Lead Name: {$name}\n"
        . "Phone: +{$phone}\n"
        . "HTTP Code: {$httpCode}\n"
        . "Failure Reason: {$reason}\n\n"
        . "Salesforce Response:\n"
        . (is_string($sfResp) ? $sfResp : json_encode($sfResp, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES))
        . "\n\nSubmitted Payload:\n"
        . json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)
        . "\n";
}

// ---------- TEST MODE (?test_mail=1) ----------
if (isset($_GET['test_mail']) && $_GET['test_mail'] === '1') {
    $dummyPayload = [
        'FirstName' => 'Test',
        'LastName' => 'Alert',
        'Phone__c' => '9876543210',
        'Country_Code__c' => '91',
        'Interested_Project__c' => 'G Square Test Project',
        'LeadSource' => 'Website',
        'Sub_Source__c' => 'Google_LP_Org'
    ];
    $subject = '[TEST ALERT] G Square Lead Failure Notification';
    $body = buildAlertBody('Manual SMTP Failure Alert Test (?test_mail=1)', 200, ['Status' => 'Failed', 'Msg' => 'Simulated test failure'], $dummyPayload);
    $mailResult = sendSmtpAlert($SMTP_HOST, $SMTP_PORT, $SMTP_USER, $SMTP_PASS, $ALERT_TO, $subject, $body);
    echo json_encode([
        'test' => true,
        'alertRecipient' => $ALERT_TO,
        'mailResult' => $mailResult
    ]);
    exit;
}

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
    $err = 'PHP curl extension is not installed';
    $project = $payload['Interested_Project__c'] ?? 'G Square';
    $subject = "[ALERT] G Square Lead Failed - {$project}";
    sendSmtpAlert($SMTP_HOST, $SMTP_PORT, $SMTP_USER, $SMTP_PASS, $ALERT_TO, $subject, buildAlertBody($err, 500, null, $payload));
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $err]);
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
    $project = $payload['Interested_Project__c'] ?? 'G Square';
    $subject = "[ALERT] G Square Lead Network Error - {$project}";
    $mailResult = sendSmtpAlert($SMTP_HOST, $SMTP_PORT, $SMTP_USER, $SMTP_PASS, $ALERT_TO, $subject, buildAlertBody($curl_error, $http_code, null, $payload));
    http_response_code(502);
    echo json_encode([
        'success' => false,
        'error' => $curl_error,
        'httpCode' => $http_code,
        'alertMail' => $mailResult
    ]);
    exit;
}

$decoded = json_decode($sfdc_response, true);
if (isset($decoded['Status'])) {
    $sf_ok = ($decoded['Status'] === 'Success');
} else {
    $sf_ok = ($http_code >= 200 && $http_code < 300);
}

$alertMail = null;
if (!$sf_ok) {
    $project = $payload['Interested_Project__c'] ?? 'G Square';
    $leadName = trim(($payload['FirstName'] ?? '') . ' ' . ($payload['LastName'] ?? ''));
    $reason = $decoded['Msg'] ?? "Salesforce returned HTTP {$http_code}";
    $subject = "[ALERT] G Square Lead Failed - {$project} ({$leadName})";
    $alertMail = sendSmtpAlert($SMTP_HOST, $SMTP_PORT, $SMTP_USER, $SMTP_PASS, $ALERT_TO, $subject, buildAlertBody($reason, $http_code, $decoded ?: $sfdc_response, $payload));
}

echo json_encode([
    'success' => $sf_ok,
    'httpCode' => $http_code,
    'salesforceResponse' => $decoded ?: $sfdc_response,
    'alertMail' => $alertMail
]);
