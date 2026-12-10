<?php
// Private stats page. Open as /stats.php?key=<key>. Only the key's hash is stored here.
date_default_timezone_set('Africa/Nairobi');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
$HASH = 'c8077834498a99f24cbf51d2d015f566112b9c30b7004a97f625e933ffdb278f';
$k = (string)($_GET['key'] ?? '');
if (!hash_equals($HASH, hash('sha256', $k))) { http_response_code(404); exit('Not found'); }
$days = 30; $rows = []; $pages = []; $refs = []; $devs = []; $vis30 = [];
for ($i = 0; $i < $days; $i++) {
  $d = date('Y-m-d', strtotime("-$i day"));
  $f = __DIR__ . "/_stats/$d.log";
  $views = 0; $uv = [];
  if (is_file($f)) {
    foreach (file($f, FILE_IGNORE_NEW_LINES) as $ln) {
      $e = json_decode($ln, true); if (!$e) continue;
      $views++; $uv[$e['v']] = 1; $vis30[$d . $e['v']] = 1;
      $pages[$e['p']] = ($pages[$e['p']] ?? 0) + 1;
      if ($e['r'] !== '') $refs[$e['r']] = ($refs[$e['r']] ?? 0) + 1;
      $devs[$e['d']] = ($devs[$e['d']] ?? 0) + 1;
    }
  }
  $rows[$d] = [$views, count($uv)];
}
arsort($pages); arsort($refs); arsort($devs);
function t($a, $n = 15) { $o = ''; foreach (array_slice($a, 0, $n, true) as $k => $v) $o .= '<tr><td>' . htmlspecialchars($k) . '</td><td class="n">' . $v . '</td></tr>'; return $o ?: '<tr><td colspan="2">None yet</td></tr>'; }
$tv = array_sum(array_column($rows, 0));
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Stats</title>
<style>body{font:15px/1.5 system-ui,sans-serif;color:#0b2540;margin:0;background:#f4f7fb}main{max-width:980px;margin:0 auto;padding:32px 20px}h1{font-family:Georgia,serif;margin:0 0 4px}h2{font-family:Georgia,serif;font-size:1.15rem;margin:30px 0 8px}table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #dbe3ee}td,th{padding:8px 12px;border-bottom:1px solid #e8eef5;text-align:left}th{background:#0b2540;color:#fff;font-weight:600}.n{text-align:right;width:90px}.g{display:grid;grid-template-columns:1fr 1fr;gap:24px}@media(max-width:720px){.g{grid-template-columns:1fr}}.k{display:flex;gap:28px;margin:14px 0}.k div{background:#fff;border:1px solid #dbe3ee;border-left:3px solid #c8102e;padding:12px 18px}.k b{display:block;font-size:1.6rem}button{font:inherit;padding:8px 14px;border:1px solid #0b2540;background:#fff;border-radius:999px;cursor:pointer}</style></head><body><main>
<h1>Omuma website stats</h1><p>Last <?= $days ?> days. No cookies and no stored IP addresses. Bots filtered.</p>
<div class="k"><div><b><?= $tv ?></b>page views</div><div><b><?= count($vis30) ?></b>visits (daily unique)</div><div><b><?= $rows[date('Y-m-d')][0] ?></b>views today</div></div>
<p><button onclick="localStorage.setItem('omuma_ignore','1');this.textContent='This browser is now excluded'">Exclude my visits from this browser</button></p>
<div class="g"><div><h2>Top pages</h2><table><tr><th>Page</th><th class="n">Views</th></tr><?= t($pages) ?></table></div>
<div><h2>Where visitors came from</h2><table><tr><th>Site</th><th class="n">Views</th></tr><?= t($refs) ?></table><h2>Devices</h2><table><tr><th>Device</th><th class="n">Views</th></tr><?= t($devs) ?></table></div></div>
<h2>By day</h2><table><tr><th>Date</th><th class="n">Views</th><th class="n">Visitors</th></tr><?php foreach ($rows as $d => $r) echo '<tr><td>' . $d . '</td><td class="n">' . $r[0] . '</td><td class="n">' . $r[1] . '</td></tr>'; ?></table>
</main></body></html>
