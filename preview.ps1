# Lightweight local HTTP preview server for ChiaHao Liu Portfolio
# Usage: powershell -ExecutionPolicy Bypass -File .\preview.ps1

param(
    [int]$Port = 8088,
    [string]$Root = $PSScriptRoot
)

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.png'  = 'image/png'
    '.webp' = 'image/webp'
    '.svg'  = 'image/svg+xml'
    '.mp4'  = 'video/mp4'
    '.pdf'  = 'application/pdf'
    '.ico'  = 'image/x-icon'
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Host "Serving $Root at $prefix (Press Ctrl+C to stop)"

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        try {
            $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
            if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = 'index.html' }
            $reqPath = [Uri]::UnescapeDataString($reqPath)
            $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root ($reqPath -replace '/', '\')))
            $rootFull = [System.IO.Path]::GetFullPath($Root)

            if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $fullPath -PathType Leaf)) {
                $ctx.Response.StatusCode = 404
                $buf = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $reqPath")
                $ctx.Response.OutputStream.Write($buf, 0, $buf.Length)
                $ctx.Response.Close()
                continue
            }

            $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
            $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
            $ctx.Response.Headers.Add('Cache-Control', 'no-cache')
            $ctx.Response.Headers.Add('Accept-Ranges', 'bytes')
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $total = $bytes.Length
            $rangeHeader = $ctx.Request.Headers['Range']

            if ($rangeHeader -and $rangeHeader -match '^bytes=(\d*)-(\d*)$') {
                $start = if ($Matches[1]) { [int64]$Matches[1] } else { 0 }
                $end = if ($Matches[2]) { [int64]$Matches[2] } else { $total - 1 }
                if ($end -ge $total) { $end = $total - 1 }
                if ($start -gt $end -or $start -lt 0) {
                    $ctx.Response.StatusCode = 416
                    $ctx.Response.Close()
                    continue
                }
                $len = $end - $start + 1
                $ctx.Response.StatusCode = 206
                $ctx.Response.Headers.Add('Content-Range', "bytes $start-$end/$total")
                $ctx.Response.ContentLength64 = $len
                $ctx.Response.OutputStream.Write($bytes, [int]$start, [int]$len)
            } else {
                $ctx.Response.ContentLength64 = $total
                $ctx.Response.OutputStream.Write($bytes, 0, $total)
            }
            $ctx.Response.Close()
        } catch {
            try { $ctx.Response.Abort() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
