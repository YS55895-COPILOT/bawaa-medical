# BAWAA MEDICAL Automatic Local Web Server Launcher
$folder = "C:\Users\snkmu\.gemini\antigravity\scratch\bawaa-medical"
$portsToTry = @(8080, 3000, 8000, 8081)

$listener = $null
$activePort = $null

foreach ($port in $portsToTry) {
    try {
        $l = New-Object System.Net.HttpListener
        $l.Prefixes.Add("http://localhost:$port/")
        $l.Start()
        $listener = $l
        $activePort = $port
        break
    } catch {
        # Try next port if busy
    }
}

if (-not $listener) {
    Write-Error "Could not start server on any available port."
    exit 1
}

$serverUrl = "http://localhost:$activePort/"

Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host " ⚕️  BAWAA MEDICAL DEVELOPMENT SERVER IS NOW LIVE! " -ForegroundColor Yellow
Write-Host " 🌐  Browser URL: $serverUrl " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Yellow

# Automatically launch browser
try {
    Start-Process $serverUrl
} catch {
    # If auto-open fails, print URL clearly
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $localPath = $request.Url.LocalPath
        if ($localPath -eq "/" -or $localPath -eq "" -or $localPath -eq "/index.html") {
            $localPath = "/bmw.html"
        }
        
        $filePath = Join-Path $folder $localPath.TrimStart('/').Replace('/', '\')
        
        if (Test-Path $filePath -PathType Leaf) {
            $content = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            
            switch ($ext) {
                ".html" { $response.ContentType = "text/html; charset=utf-8" }
                ".css"  { $response.ContentType = "text/css; charset=utf-8" }
                ".js"   { $response.ContentType = "text/javascript; charset=utf-8" }
                ".jsx"  { $response.ContentType = "text/javascript; charset=utf-8" }
                ".json" { $response.ContentType = "application/json; charset=utf-8" }
                ".jpg"  { $response.ContentType = "image/jpeg" }
                ".jpeg" { $response.ContentType = "image/jpeg" }
                ".png"  { $response.ContentType = "image/png" }
                ".svg"  { $response.ContentType = "image/svg+xml" }
                default { $response.ContentType = "application/octet-stream" }
            }
            
            $response.ContentLength64 = $content.Length
            $response.OutputStream.Write($content, 0, $content.Length)
        } else {
            # Fallback to bmw.html
            $fallbackPath = Join-Path $folder "bmw.html"
            if (Test-Path $fallbackPath) {
                $content = [System.IO.File]::ReadAllBytes($fallbackPath)
                $response.ContentType = "text/html; charset=utf-8"
                $response.ContentLength64 = $content.Length
                $response.OutputStream.Write($content, 0, $content.Length)
            } else {
                $response.StatusCode = 404
                $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $response.ContentLength64 = $buffer.Length
                $response.OutputStream.Write($buffer, 0, $buffer.Length)
            }
        }
        $response.Close()
    }
} catch {
    Write-Error $_.Exception.Message
} finally {
    if ($listener -and $listener.IsListening) { $listener.Stop() }
}
