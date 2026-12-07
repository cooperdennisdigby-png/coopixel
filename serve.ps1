param(
  [int]$Port = 8765
)

$root = $PSScriptRoot
$fullRoot = [System.IO.Path]::GetFullPath($root)
$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Output "Coopixel server listening on $prefix (root: $root)"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".json" = "application/json; charset=utf-8"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = [System.Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart("/")
      if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = "index.html" }
      $filePath = Join-Path $root ($reqPath -replace "/", "\")
      $fullFile = [System.IO.Path]::GetFullPath($filePath)

      if ($fullFile.StartsWith($fullRoot) -and (Test-Path $fullFile -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($fullFile).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $ctx.Response.Headers["Cache-Control"] = "no-store, no-cache, must-revalidate"
        $bytes = [System.IO.File]::ReadAllBytes($fullFile)
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
        $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
      }
    } catch {
      $ctx.Response.StatusCode = 400
      $msg = [System.Text.Encoding]::UTF8.GetBytes("400 Bad Request")
      $ctx.Response.OutputStream.Write($msg, 0, $msg.Length)
    } finally {
      $ctx.Response.Close()
    }
  }
} finally {
  $listener.Stop()
}
