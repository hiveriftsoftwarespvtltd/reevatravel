# Reevah Trails - Local Web Server (PowerShell built-in, no installs)
# Open: http://localhost:8000

$port   = 8000
$root   = $PSScriptRoot
$prefix = "http://localhost:$port/"

$mime = @{}
$mime[".html"]  = "text/html"
$mime[".css"]   = "text/css"
$mime[".js"]    = "application/javascript"
$mime[".png"]   = "image/png"
$mime[".jpg"]   = "image/jpeg"
$mime[".jpeg"]  = "image/jpeg"
$mime[".gif"]   = "image/gif"
$mime[".svg"]   = "image/svg+xml"
$mime[".ico"]   = "image/x-icon"
$mime[".json"]  = "application/json"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host ""
Write-Host "======================================" -ForegroundColor Yellow
Write-Host "  REEVAH TRAILS  -  Local Server" -ForegroundColor Yellow
Write-Host "======================================" -ForegroundColor Yellow
Write-Host "  Site URL : http://localhost:$port" -ForegroundColor Green
Write-Host "  Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host "======================================" -ForegroundColor Yellow
Write-Host ""

Start-Process "http://localhost:$port"

while ($listener.IsListening) {
    $context  = $listener.GetContext()
    $request  = $context.Request
    $response = $context.Response

    $urlPath = $request.Url.LocalPath.TrimStart('/')
    if ($urlPath -eq "" -or $urlPath -eq "/") {
        $urlPath = "index.html"
    }

    $filePath = Join-Path $root $urlPath

    if (Test-Path $filePath -PathType Leaf) {
        $ext  = [System.IO.Path]::GetExtension($filePath).ToLower()
        $ct   = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
        $data = [System.IO.File]::ReadAllBytes($filePath)

        $response.StatusCode      = 200
        $response.ContentType     = $ct
        $response.ContentLength64 = $data.Length
        $response.OutputStream.Write($data, 0, $data.Length)

        Write-Host "  200  $($request.Url.LocalPath)" -ForegroundColor Green
    } else {
        $fb   = Join-Path $root "index.html"
        $data = [System.IO.File]::ReadAllBytes($fb)

        $response.StatusCode      = 200
        $response.ContentType     = "text/html"
        $response.ContentLength64 = $data.Length
        $response.OutputStream.Write($data, 0, $data.Length)

        Write-Host "  404->index  $($request.Url.LocalPath)" -ForegroundColor Yellow
    }

    $response.OutputStream.Close()
}
