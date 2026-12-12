<?php
// Cookie-free page-view counter. Stores no IP address: a visitor is a daily-rotating hash.
date_default_timezone_set('Africa/Nairobi');
header('Cache-Control: no-store');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(204); exit; }
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
if ($ua === '' || preg_match('/bot|crawl|spider|slurp|facebookexternalhit|preview|monitor|curl|wget|python|headless|lighthouse|pingdom|uptime|scan|fetch|httpclient|go-http|java\//i', $ua)) { http_response_code(204); exit; }
$raw = file_get_contents('php://input', false, null, 0, 2048);
$j = json_decode($raw, true);
if (!is_array($j) || !isset($j['p'])) { http_response_code(204); exit; }
$p = (string)$j['p'];
if ($p === '' || $p[0] !== '/' || strlen($p) > 200 || preg_match('/[\x00-\x1f\s<>"\']/', $p)) { http_response_code(204); exit; }
$ref = '';
if (!empty($j['r'])) {
  $h = parse_url((string)$j['r'], PHP_URL_HOST);
  if ($h && !preg_match('/(^|\.)omumagroup\.com$/i', $h)) { $ref = strtolower(substr($h, 0, 80)); }
}
$w = (int)($j['w'] ?? 0);
$dev = $w <= 0 ? '?' : ($w < 700 ? 'phone' : ($w < 1100 ? 'tablet' : 'desktop'));
$dir = __DIR__ . '/_stats';
if (!is_dir($dir)) { @mkdir($dir, 0755, true); }
$sf = $dir . '/secret.txt';
if (!is_file($sf)) { @file_put_contents($sf, bin2hex(random_bytes(24))); }
$secret = trim((string)@file_get_contents($sf));
$day = date('Y-m-d');
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$v = substr(hash('sha256', $secret . $day . $ip . $ua), 0, 16);
$line = json_encode(['t' => date('H:i:s'), 'p' => $p, 'r' => $ref, 'v' => $v, 'd' => $dev], JSON_UNESCAPED_SLASHES) . "\n";
$lf = $dir . '/' . $day . '.log';
if (is_file($lf) && filesize($lf) > 2097152) { http_response_code(204); exit; }
@file_put_contents($lf, $line, FILE_APPEND | LOCK_EX);
http_response_code(204);
