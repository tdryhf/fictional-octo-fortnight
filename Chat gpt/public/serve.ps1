# Class 8I Assembly: plays the show from this folder with no internet and nothing to install.
# Started by "Play Show (Windows).bat". Serves this folder on http://localhost:8123 and opens it in the browser.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8123
$prefix = "http://localhost:$port/"
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript'; '.css'='text/css'; '.json'='application/json';
  '.mp4'='video/mp4'; '.webm'='video/webm'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'; '.png'='image/png'; '.svg'='image/svg+xml';
  '.woff2'='font/woff2'; '.woff'='font/woff'; '.flac'='audio/flac'; '.mp3'='audio/mpeg'; '.wav'='audio/wav'; '.ico'='image/x-icon' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add($prefix)
try { $l.Start() } catch { Write-Host "Port $port is busy. Close the other show window and try again."; Read-Host 'Press Enter to close'; exit 1 }
Write-Host "Class 8I Assembly is running at $prefix"
Write-Host "Keep this window open during the show. Close it when you're done."
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LocalAppData\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($chrome) { Start-Process $chrome @('--autoplay-policy=no-user-gesture-required', '--start-fullscreen', $prefix) } else { Start-Process $prefix }
while ($l.IsListening) {
  $ctx = $l.GetContext(); $req = $ctx.Request; $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($req.Url.AbsolutePath.TrimStart('/'))
    if ($path -eq '') { $path = 'index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $path))
    if (-not $file.StartsWith($root) -or -not (Test-Path $file -PathType Leaf)) { $res.StatusCode = 404; $res.Close(); continue }
    $ext = [IO.Path]::GetExtension($file).ToLower(); $res.ContentType = $types[$ext]; if (-not $res.ContentType) { $res.ContentType = 'application/octet-stream' }
    $res.AddHeader('Accept-Ranges', 'bytes'); $res.AddHeader('Cache-Control', 'no-cache')
    $fs = [IO.File]::OpenRead($file); $len = $fs.Length; $start = 0; $end = $len - 1
    $range = $req.Headers['Range']
    if ($range -match 'bytes=(\d*)-(\d*)') {
      if ($matches[1] -ne '') { $start = [int64]$matches[1] }
      if ($matches[2] -ne '') { $end = [Math]::Min([int64]$matches[2], $len - 1) }
      elseif ($matches[1] -eq '') { $start = $len - [int64]$matches[2] }
      $res.StatusCode = 206; $res.AddHeader('Content-Range', "bytes $start-$end/$len")
    }
    $res.ContentLength64 = $end - $start + 1
    if ($req.HttpMethod -ne 'HEAD') {
      $fs.Seek($start, 'Begin') | Out-Null; $buf = New-Object byte[] 262144; $left = $end - $start + 1
      while ($left -gt 0) { $n = $fs.Read($buf, 0, [Math]::Min($buf.Length, $left)); if ($n -le 0) { break }; $res.OutputStream.Write($buf, 0, $n); $left -= $n }
    }
    $fs.Close()
  } catch { } finally { try { $res.Close() } catch { } }
}
