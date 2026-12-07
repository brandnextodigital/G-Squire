<?php
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/php_errors.log');
error_reporting(E_ALL);
session_start();

// ---------- CONFIG ----------
// Credentials come from the DB Users screen. Prefer environment variables on the server if you can.
$DB_HOST  = getenv('GS_DB_HOST')  ?: 'localhost';
$DB_USER  = getenv('GS_DB_USER')  ?: 'wp8677@gsquarese';
$DB_PASS  = getenv('GS_DB_PASS')  ?: '0ae886306e';
$DB_NAME  = getenv('GS_DB_NAME')  ?: 'gsquaresevenhillscitycom6156';
$DB_PORT  = (int)(getenv('GS_DB_PORT') ?: 3306);
$DB_TABLE = getenv('GS_DB_TABLE') ?: 'shcbygsquareleads';
define('LEADS_TABLE', $DB_TABLE);

$SF_URL      = 'https://gsquaregroup.my.salesforce-sites.com/services/apexrest/LeadGenerate';
$SF_CAMPAIGN = '7015j0000011WjFAAU';
$PROJECT     = 'G Square Seven Hills City | Kovaipudur';

// ---------- Google Sheet (via Apps Script web app) ----------
// Paste the Apps Script (Code.gs) I provided into your Sheet, Deploy > Web app,
// then paste the /exec URL below. Leave blank to turn the Sheet off.
$SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzGsf8fLLm7twLHRmhhU4CzsQacU-jr3vAGdOVzr7_jg8fpNHhLcThdXVmLORBQfEI/exec';                 // e.g. https://script.google.com/macros/s/AKfy..../exec
$SHEET_TOKEN       = 'shc-7h-2026';      // must match SHEET_TOKEN inside the Apps Script

// Extra URL parameters sent to Salesforce.
// Left side  = Salesforce field API name (rename here if your admin uses different names)
// Right side = URL parameter name
// If Salesforce rejects a field, delete that line or set $SF_SEND_EXTRA_FIELDS = false.
// Every parameter is ALSO written into the Lead Description, so nothing is lost either way.
$SF_SEND_EXTRA_FIELDS = true;
$SF_EXTRA_FIELDS = [
    'UTM_Campaign_ID__c'  => 'utm_campaignid',
    'UTM_Adgroup__c'      => 'utm_adgroup',
    'UTM_Adgroup_ID__c'   => 'utm_adgroupid',
    'UTM_Matchtype__c'    => 'utm_matchtype',
    'UTM_Device__c'       => 'utm_device',
    'UTM_Network__c'      => 'utm_network',
    'UTM_Placement__c'    => 'utm_placement',
    'UTM_Loc_Physical__c' => 'utm_loc_physical',
    'UTM_Loc_Interest__c' => 'utm_loc_interest',
];

header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("Pragma: no-cache");

$wantsJson = (
    (($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'XMLHttpRequest') ||
    (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false)
);

function respond($ok, $message, $wantsJson, $redirect = 'thankyou.php') {
    if ($wantsJson) {
        header('Content-Type: application/json');
        http_response_code($ok ? 200 : 400);
        echo json_encode(['ok' => $ok, 'message' => $message, 'redirect' => $ok ? $redirect : null]);
    } else {
        if ($ok) { header("Location: $redirect"); }
        else     { echo htmlspecialchars($message); }
    }
    exit;
}

function logLine($text) {
    @file_put_contents(__DIR__ . '/response.log', "\n[" . date('Y-m-d H:i:s') . "] " . $text . "\n", FILE_APPEND | LOCK_EX);
}

register_shutdown_function(function () {
    $e = error_get_last();
    if ($e && in_array($e['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR], true)) {
        logLine("FATAL: {$e['message']} in {$e['file']}:{$e['line']}");
    }
});

function dbConnect($host, $user, $pass, $name, $port) {
    mysqli_report(MYSQLI_REPORT_OFF);
    $c = @new mysqli($host, $user, $pass, $name, $port);
    if (!$c->connect_error) return [$c, ''];
    $err1 = $c->connect_error;
    $c2 = mysqli_init();
    @$c2->ssl_set(null, null, null, null, null);
    if (@$c2->real_connect($host, $user, $pass, $name, $port, null, MYSQLI_CLIENT_SSL)) return [$c2, ''];
    return [null, $err1 . ' | SSL retry: ' . mysqli_connect_error()];
}

// Creates the leads table if missing and adds any missing columns
function ensureSchema($conn) {
    $conn->query("CREATE TABLE IF NOT EXISTS `" . LEADS_TABLE . "` (
        id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NULL,
        email VARCHAR(255) NULL,
        phone VARCHAR(50) NULL,
        message TEXT NULL,
        interested_project VARCHAR(255) NULL,
        source VARCHAR(255) NULL,
        sub_source VARCHAR(255) NULL,
        utm_source VARCHAR(255) NULL,
        utm_medium VARCHAR(255) NULL,
        utm_campaign VARCHAR(255) NULL,
        utm_content VARCHAR(255) NULL,
        utm_term VARCHAR(255) NULL,
        utm_keyword VARCHAR(255) NULL,
        utm_display VARCHAR(255) NULL,
        utm_agid VARCHAR(100) NULL,
        utm_campaignid VARCHAR(100) NULL,
        utm_adgroup VARCHAR(255) NULL,
        utm_matchtype VARCHAR(50) NULL,
        utm_device VARCHAR(50) NULL,
        utm_network VARCHAR(50) NULL,
        utm_placement VARCHAR(500) NULL,
        utm_loc_physical VARCHAR(100) NULL,
        utm_loc_interest VARCHAR(100) NULL,
        all_url_params TEXT NULL,
        fbclid VARCHAR(500) NULL,
        msclkid VARCHAR(500) NULL,
        landing_url TEXT NULL,
        landing_query_params TEXT NULL,
        ad_name VARCHAR(255) NULL,
        ad_set VARCHAR(255) NULL,
        facebook_lead_id VARCHAR(255) NULL,
        google_gclid VARCHAR(255) NULL,
        salesforce_response TEXT NULL,
        salesforce_status VARCHAR(20) NULL,
        form_type VARCHAR(50) NULL,
        ip_address VARCHAR(64) NULL,
        user_agent VARCHAR(500) NULL,
        created_at DATETIME NULL
    ) CHARACTER SET utf8mb4");

    $existing = [];
    if ($res = $conn->query("SHOW COLUMNS FROM `" . LEADS_TABLE . "`")) {
        while ($row = $res->fetch_assoc()) { $existing[$row['Field']] = $row; }
        $res->free();
    } else {
        logLine("DB SHOW COLUMNS ERROR: " . $conn->error);
        return [];
    }

    $wanted = [
        'message' => 'TEXT NULL', 'interested_project' => 'VARCHAR(255) NULL', 'source' => 'VARCHAR(255) NULL',
        'sub_source' => 'VARCHAR(255) NULL', 'utm_source' => 'VARCHAR(255) NULL', 'utm_medium' => 'VARCHAR(255) NULL',
        'utm_campaign' => 'VARCHAR(255) NULL', 'utm_content' => 'VARCHAR(255) NULL', 'utm_agid' => 'VARCHAR(100) NULL',
        'utm_term' => 'VARCHAR(255) NULL', 'utm_keyword' => 'VARCHAR(255) NULL', 'utm_display' => 'VARCHAR(255) NULL',
        'utm_campaignid' => 'VARCHAR(100) NULL', 'utm_adgroup' => 'VARCHAR(255) NULL',
        'utm_matchtype' => 'VARCHAR(50) NULL', 'utm_device' => 'VARCHAR(50) NULL', 'utm_network' => 'VARCHAR(50) NULL',
        'utm_placement' => 'VARCHAR(500) NULL', 'utm_loc_physical' => 'VARCHAR(100) NULL',
        'utm_loc_interest' => 'VARCHAR(100) NULL', 'all_url_params' => 'TEXT NULL',
        'fbclid' => 'VARCHAR(500) NULL', 'msclkid' => 'VARCHAR(500) NULL',
        'landing_url' => 'TEXT NULL', 'landing_query_params' => 'TEXT NULL', 'ad_name' => 'VARCHAR(255) NULL',
        'ad_set' => 'VARCHAR(255) NULL', 'facebook_lead_id' => 'VARCHAR(255) NULL', 'google_gclid' => 'VARCHAR(255) NULL',
        'salesforce_response' => 'TEXT NULL', 'salesforce_status' => 'VARCHAR(20) NULL', 'form_type' => 'VARCHAR(50) NULL',
        'ip_address' => 'VARCHAR(64) NULL', 'user_agent' => 'VARCHAR(500) NULL', 'created_at' => 'DATETIME NULL',
    ];
    foreach ($wanted as $col => $def) {
        if (!isset($existing[$col])) {
            if ($conn->query("ALTER TABLE `" . LEADS_TABLE . "` ADD COLUMN `$col` $def")) {
                $existing[$col] = ['Field' => $col];
            } else {
                logLine("DB ALTER ADD $col ERROR: " . $conn->error);
            }
        }
    }
    return array_keys($existing);
}

// ---------- basic checks ----------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request.', $wantsJson);
}

logLine("HIT form_type=" . ($_POST['form_type'] ?? 'none') . " fields=" . implode(',', array_keys($_POST)));

// Honeypot: bots fill this hidden field, humans never see it
if (!empty($_POST['website'])) {
    respond(true, 'OK', $wantsJson);
}

// Simple double-submit guard
if (isset($_SESSION['last_submit']) && (time() - $_SESSION['last_submit']) < 5) {
    respond(true, 'OK', $wantsJson);
}

$name  = trim($_POST['name']  ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');

if ($name === '' || $phone === '') {
    respond(false, 'Name and phone are required.', $wantsJson);
}
if (preg_match('~[0-9]~', $name)) {
    respond(false, 'Please enter a valid name.', $wantsJson);
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {   // email is optional (no email field on the page)
    respond(false, 'Please enter a valid email address.', $wantsJson);
}

// Normalise to a 10-digit Indian mobile number (handles +91 / 0 prefixes from autofill)
$phone_clean = preg_replace('/\D/', '', $phone);
if (strlen($phone_clean) > 10) { $phone_clean = preg_replace('/^(91|0)+/', '', $phone_clean); }
$phone_clean = substr($phone_clean, -10);
if (!preg_match('/^[6-9][0-9]{9}$/', $phone_clean)) {
    respond(false, 'Please enter a valid 10-digit mobile number.', $wantsJson);
}

$_SESSION['last_submit'] = time();

// ---------- collect data ----------
$allowedForms = ['hero_enquiry', 'callback_form', 'popup_form'];
$form_type = $_POST['form_type'] ?? '';
if (!in_array($form_type, $allowedForms, true)) {
    $form_type = 'seven_hills_landing';
}

$message = trim($_POST['message'] ?? '');

// Attribution: POST first, then the landing URL query string
$landingUrl = trim($_POST['landing_url'] ?? '');
$landingQueryParams = trim($_POST['landing_query_params'] ?? '');
$urlParams = [];
if ($landingUrl !== '') {
    $parsedQuery = parse_url($landingUrl, PHP_URL_QUERY);
    if (is_string($parsedQuery) && $parsedQuery !== '') { parse_str($parsedQuery, $urlParams); }
}
if (!$urlParams && $landingQueryParams !== '') { parse_str($landingQueryParams, $urlParams); }

// A value is empty if blank, an array, or an unreplaced Google Ads placeholder like {keyword}
function cleanParam($v) {
    if (is_array($v)) return '';
    $v = trim((string)$v);
    if ($v === '' || preg_match('/^\{[^}]*\}$/', $v)) return '';
    return $v;
}

// Lookups ignore capitalisation: Source / source / SOURCE all match
$POST_LC = array_change_key_case($_POST, CASE_LOWER);
$URL_LC  = array_change_key_case($urlParams, CASE_LOWER);
function leadValue($postKeys, $urlKeys = [], $default = '') {
    foreach ($postKeys as $key) {
        $k = strtolower($key);
        if (isset($GLOBALS['POST_LC'][$k]) && ($v = cleanParam($GLOBALS['POST_LC'][$k])) !== '') return $v;
    }
    foreach ($urlKeys as $key) {
        $k = strtolower($key);
        if (isset($GLOBALS['URL_LC'][$k]) && ($v = cleanParam($GLOBALS['URL_LC'][$k])) !== '') return $v;
    }
    return $default;
}

// Every parameter from the landing URL (domain excluded), placeholders dropped
$allParams = [];
foreach ($urlParams as $k => $v) {
    if (($v = cleanParam($v)) !== '') $allParams[$k] = substr($v, 0, 500);
}
$allParamsJson = $allParams ? json_encode($allParams, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : '';

// SOURCE / SUB SOURCE
// 1) Taken from the page's own address (e.g. ?source=Google Search&subsource=Google Search LP)
// 2) otherwise from the form
// 3) otherwise Source = Website, Sub Source = Google_Org_LP
// Values that tracking tags add for "no campaign" visits (Direct, (direct), (none) ...) are ignored,
// so a normal visit is always saved as Website.
$SOURCE_DEFAULT    = 'Website';
$SUBSOURCE_DEFAULT = 'Google_Org_LP';
function notJunk($v) {
    $v = cleanParam($v);
    return in_array(strtolower(trim($v, " ()")), ['', 'direct', 'none', 'not set', 'undefined', 'null', 'organic'], true) ? '' : $v;
}
function pickValue($names, $default) {
    foreach ([$GLOBALS['URL_LC'], $GLOBALS['POST_LC']] as $bag) {         // URL first, then form
        foreach ($names as $n) {
            $n = strtolower($n);
            if (isset($bag[$n]) && ($v = notJunk($bag[$n])) !== '') return $v;
        }
    }
    return $default;
}
$source    = pickValue(['source', 'lead_source'], $SOURCE_DEFAULT);
$subSource = pickValue(['subsource', 'sub_source', 'sub-source', 'utm_sub_source', 'utm_subsource'], $SUBSOURCE_DEFAULT);
if ($source !== $SOURCE_DEFAULT || $subSource !== $SUBSOURCE_DEFAULT) {
    logLine("SOURCE from " . ($URL_LC ? 'URL/form' : 'form') . ": source=$source subsource=$subSource (posted source=" . ($_POST['source'] ?? '-') . ")");
}
$utmSource  = leadValue(['utmSource', 'utm_source'], ['utm_source', 'utmSource']);
$utmMedium  = leadValue(['utmMedium', 'utm_medium'], ['utm_medium', 'utmMedium']);
$campaign   = leadValue(['campaign', 'utm_campaign', 'utmCampaign'], ['utm_campaign', 'utmCampaign', 'campaign']);
$utmContent = leadValue(['utmContent', 'utm_content'], ['utm_content', 'utmContent']);
$utmTerm    = leadValue(['utmTerm', 'utm_term'], ['utm_term', 'utmTerm']);
$utmKeyword = leadValue(['utmKeyword', 'utm_keyword'], ['utm_keyword', 'utmKeyword']);
$utmDisplay = leadValue(['utmDisplay', 'utm_display'], ['utm_display', 'utmDisplay']);
$utmAgid    = leadValue(['utm_agid', 'utmAgid', 'utm_adgroup_id', 'utm_adgroupid'], ['utm_adgroupid', 'utm_agid', 'utm_adgroup_id', 'utmAgid']);
$utmCampaignId  = leadValue(['utm_campaignid'], ['utm_campaignid', 'utm_campaign_id', 'campaignid']);
$utmAdgroup     = leadValue(['utm_adgroup'], ['utm_adgroup']);
$utmMatchtype   = leadValue(['utm_matchtype'], ['utm_matchtype', 'matchtype']);
$utmDevice      = leadValue(['utm_device'], ['utm_device', 'device']);
$utmNetwork     = leadValue(['utm_network'], ['utm_network', 'network']);
$utmPlacement   = leadValue(['utm_placement'], ['utm_placement', 'placement']);
$utmLocPhysical = leadValue(['utm_loc_physical'], ['utm_loc_physical', 'loc_physical_ms']);
$utmLocInterest = leadValue(['utm_loc_interest'], ['utm_loc_interest', 'loc_interest_ms']);
$gclid      = leadValue(['gclid'], ['gclid']);
$fbclid     = leadValue(['fbclid'], ['fbclid']);
$msclkid    = leadValue(['msclkid'], ['msclkid']);
$ad_name    = leadValue(['adName', 'ad_name'], ['ad_name', 'adName'], 'Website');
$ad_set     = leadValue(['adSet', 'ad_set'], ['ad_set', 'adSet'], 'Website');
$fb_lead_id = leadValue(['fbLeadId', 'fb_lead_id', 'lead_id'], ['fbLeadId', 'lead_id']);
$project    = $PROJECT;

$ip_address = $_SERVER['REMOTE_ADDR'] ?? '';
$user_agent = substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 500);

$parts     = preg_split('/\s+/', $name, 2);
$firstName = $parts[0];
$lastName  = $parts[1] ?? $parts[0];
$_SESSION['lead_name'] = $firstName;

$description = "Lead from Seven Hills City Landing Page [$form_type]";
if ($message !== '') {
    $description .= "\nMessage: " . $message;
}
if ($allParams) {
    $description .= "\n\nURL Parameters:";
    foreach ($allParams as $k => $v) { $description .= "\n$k: $v"; }
}

// ---------- 1. Database (saved FIRST so a Salesforce failure never loses the lead) ----------
$db_saved = false;
$lead_id  = null;
$conn     = null;
$existing = [];

list($conn, $connErr) = dbConnect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME, $DB_PORT);
if (!$conn) {
    logLine("DB CONNECT ERROR: " . $connErr);
} else {
    $conn->set_charset('utf8mb4');
    $existing = ensureSchema($conn);


    $data = [
        'name' => $name, 'email' => $email, 'phone' => $phone_clean, 'message' => $message,
        'interested_project' => $project, 'source' => $source, 'sub_source' => $subSource,
        'utm_source' => $utmSource, 'utm_medium' => $utmMedium, 'utm_campaign' => $campaign,
        'utm_content' => $utmContent, 'utm_agid' => $utmAgid, 'utm_term' => $utmTerm,
        'utm_keyword' => $utmKeyword, 'utm_display' => $utmDisplay,
        'utm_campaignid' => $utmCampaignId, 'utm_adgroup' => $utmAdgroup, 'utm_matchtype' => $utmMatchtype,
        'utm_device' => $utmDevice, 'utm_network' => $utmNetwork, 'utm_placement' => $utmPlacement,
        'utm_loc_physical' => $utmLocPhysical, 'utm_loc_interest' => $utmLocInterest,
        'all_url_params' => $allParamsJson,
        'fbclid' => $fbclid, 'msclkid' => $msclkid,
        'landing_url' => $landingUrl, 'landing_query_params' => $landingQueryParams,
        'ad_name' => $ad_name, 'ad_set' => $ad_set, 'facebook_lead_id' => $fb_lead_id, 'google_gclid' => $gclid,
        'salesforce_response' => '', 'salesforce_status' => 'pending',
        'form_type' => $form_type, 'ip_address' => $ip_address, 'user_agent' => $user_agent,
    ];

    $cols = []; $vals = [];
    foreach ($data as $col => $val) {
        if (in_array($col, $existing, true)) { $cols[] = "`$col`"; $vals[] = (string)$val; }
        else { logLine("DB column missing, skipped: $col"); }
    }
    $colSql = implode(',', $cols);
    $phSql  = implode(',', array_fill(0, count($cols), '?'));
    if (in_array('created_at', $existing, true)) { $colSql .= ',created_at'; $phSql .= ',NOW()'; }

    $stmt = $cols ? $conn->prepare("INSERT INTO `" . LEADS_TABLE . "` ($colSql) VALUES ($phSql)") : false;
    if ($stmt) {
        $stmt->bind_param(str_repeat('s', count($vals)), ...$vals);
        if ($stmt->execute()) {
            $lead_id  = $conn->insert_id;
            $db_saved = true;
        } else {
            logLine("DB INSERT ERROR: " . $stmt->error);
        }
        $stmt->close();
    } else {
        logLine("DB PREPARE ERROR: " . $conn->error);
    }
}

// ---------- 2. Salesforce ----------
$sfdcdata = [
    "FirstName"               => $firstName,
    "LastName"                => $lastName,
    "Email"                   => $email,
    "Phone__c"                => $phone_clean,
    "Interested_Project__c"   => $project,
    "LeadSource"              => $source,
    "Sub_Source__c"           => $subSource,
    "Last_Campaign_Lookup__c" => $SF_CAMPAIGN,
    "Ad_Name__c"              => $ad_name,
    "Ad_Set__c"               => $ad_set,
    "Description"             => $description,
    "Facebook_Lead_ID__c"     => $fb_lead_id,
    "Google_Gclid__c"         => $gclid,
    "UtmCampaign"             => $campaign,
    "UtmContent"              => $utmContent,
    "UtmMedium"               => $utmMedium,
    "UtmSource"               => $utmSource,
    "UtmTerm"                 => $utmTerm,
    "UTM_Keyword__c"          => $utmKeyword,
    "UTM_Display__c"          => $utmDisplay
];
if ($SF_SEND_EXTRA_FIELDS) {
    $extraValues = [
        'utm_campaignid' => $utmCampaignId, 'utm_adgroup' => $utmAdgroup, 'utm_adgroupid' => $utmAgid,
        'utm_matchtype' => $utmMatchtype, 'utm_device' => $utmDevice, 'utm_network' => $utmNetwork,
        'utm_placement' => $utmPlacement, 'utm_loc_physical' => $utmLocPhysical, 'utm_loc_interest' => $utmLocInterest,
    ];
    foreach ($SF_EXTRA_FIELDS as $sfField => $param) {
        $sfdcdata[$sfField] = $extraValues[$param] ?? ($allParams[$param] ?? '');
    }
}

$sfdc_response = false;
$curl_error    = '';
$sf_status     = 'failed';
if (!function_exists('curl_init')) {
    $curl_error = 'PHP curl extension is not installed';
} else {
    $curl = curl_init();
    curl_setopt_array($curl, [
        CURLOPT_URL            => $SF_URL,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_ENCODING       => '',
        CURLOPT_MAXREDIRS      => 10,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_HTTP_VERSION   => CURL_HTTP_VERSION_1_1,
        CURLOPT_CUSTOMREQUEST  => 'POST',
        CURLOPT_POSTFIELDS     => json_encode($sfdcdata),
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    ]);
    $sfdc_response = curl_exec($curl);
    $curl_error    = curl_error($curl);
    curl_close($curl);

    if ($sfdc_response && !$curl_error) {
        $decoded = json_decode($sfdc_response, true);
        if (isset($decoded['Status']) && $decoded['Status'] === 'Success') {
            $sf_status = 'success';
        }
    }
}
$sf_response = $sfdc_response ?: $curl_error;

// Update the saved row with the Salesforce result
if ($conn && $db_saved && $lead_id) {
    if ($u = $conn->prepare("UPDATE `" . LEADS_TABLE . "` SET salesforce_response = ?, salesforce_status = ? WHERE id = ?")) {
        $u->bind_param('ssi', $sf_response, $sf_status, $lead_id);
        if (!$u->execute()) { logLine("DB UPDATE ERROR: " . $u->error); }
        $u->close();
    }
}
if ($conn) { $conn->close(); }

// ---------- 2b. Google Sheet (Apps Script web app) ----------
if (!empty($SHEET_WEBHOOK_URL) && function_exists('curl_init')) {
    $sheetRow = [
        'created_at'       => date('Y-m-d H:i:s'),
        'name'             => $name,
        'phone'            => $phone_clean,
        'email'            => $email,
        'project'          => $project,
        'form_type'        => $form_type,
        'source'           => $source,
        'sub_source'       => $subSource,
        'utm_source'       => $utmSource,
        'utm_medium'       => $utmMedium,
        'utm_campaign'     => $campaign,
        'utm_content'      => $utmContent,
        'utm_term'         => $utmTerm,
        'utm_campaignid'   => $utmCampaignId,
        'utm_adgroup'      => $utmAdgroup,
        'utm_matchtype'    => $utmMatchtype,
        'utm_device'       => $utmDevice,
        'utm_network'      => $utmNetwork,
        'utm_placement'    => $utmPlacement,
        'utm_loc_physical' => $utmLocPhysical,
        'utm_loc_interest' => $utmLocInterest,
        'gclid'            => $gclid,
        'fbclid'           => $fbclid,
        'message'          => $message,
        'salesforce_status'=> $sf_status,
        'landing_url'      => $landingUrl,
        'ip_address'       => $ip_address,
        'sheet_token'      => $SHEET_TOKEN,
    ];
    $gc = curl_init();
    curl_setopt_array($gc, [
        CURLOPT_URL            => $SHEET_WEBHOOK_URL,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 4,
        CURLOPT_TIMEOUT        => 6,
        CURLOPT_FOLLOWLOCATION => true,   // Apps Script 302-redirects to googleusercontent.com
        CURLOPT_CUSTOMREQUEST  => 'POST',
        CURLOPT_POSTFIELDS     => http_build_query($sheetRow),
    ]);
    $gResp = curl_exec($gc);
    $gErr  = curl_error($gc);
    curl_close($gc);
    logLine("SHEET: " . ($gErr ? ("ERROR " . $gErr) : $gResp));
}

// ---------- 3. CSV backup ----------
$csvFile    = __DIR__ . '/sevenhills_leads.csv';
$fileExists = file_exists($csvFile);
if ($fh = @fopen($csvFile, 'a')) {
    flock($fh, LOCK_EX);
    if (!$fileExists) {
        fputcsv($fh, ['Name','Email','Phone','Message','Form','Project','Source','SubSource',
                      'UTM Source','UTM Medium','Campaign','UTM Content','Salesforce Status','Created At']);
    }
    // Prevent CSV formula injection
    $safe = function ($v) { return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v; };
    fputcsv($fh, [
        $safe($name), $safe($email), $phone_clean, $safe($message), $form_type, $project,
        $source, $subSource, $utmSource, $utmMedium, $campaign, $utmContent,
        $sf_status, date('Y-m-d H:i:s')
    ]);
    flock($fh, LOCK_UN);
    fclose($fh);
}

// ---------- 4. Log ----------
logLine(
    "FORM: $form_type | NAME: $name | PHONE: $phone_clean | SF: $sf_status | " .
    "DB: " . ($db_saved ? "YES (ID: $lead_id)" : "NO") .
    "\nURL PARAMS: " . ($allParamsJson ?: 'none') .
    "\nSF REQUEST: " . json_encode($sfdcdata, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) .
    "\nSF RESPONSE: " . $sf_response
);

respond(true, 'Thank you! We will contact you shortly.', $wantsJson);