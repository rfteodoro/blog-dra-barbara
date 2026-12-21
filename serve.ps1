# Mini servidor HTTP estático para testar o blog localmente (sem Node/Python).
# Uso: powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
# Depois abra http://127.0.0.1:8124
$root = (Get-Location).Path
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://127.0.0.1:8124/')
$listener.Start()
Write-Host "servindo $root em http://127.0.0.1:8124"
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8';
  '.js' = 'text/javascript; charset=utf-8'; '.json' = 'application/json';
  '.webmanifest' = 'application/manifest+json'; '.svg' = 'image/svg+xml';
  '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.ico' = 'image/x-icon';
  '.md' = 'text/plain; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'
}
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $resp = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($path -eq '/') { $path = '/index.html' }
    $file = Join-Path $root ($path.TrimStart('/') -replace '/', '\')
    if (Test-Path $file -PathType Leaf) {
      $bytes = [System.IO.File]::ReadAllBytes($file)
      $ext = [System.IO.Path]::GetExtension($file).ToLower()
      if ($types.ContainsKey($ext)) { $resp.ContentType = $types[$ext] }
      $resp.Headers.Add('Cache-Control', 'no-store')
      $resp.ContentLength64 = $bytes.Length
      $resp.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $resp.StatusCode = 404
      $body = [System.Text.Encoding]::UTF8.GetBytes('404')
      $resp.OutputStream.Write($body, 0, $body.Length)
    }
  } catch { }
  finally { $resp.OutputStream.Close() }
}
