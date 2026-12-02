$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$rootPrefix = $root.TrimEnd("\") + [IO.Path]::DirectorySeparatorChar
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:5500/")
$listener.Start()
Write-Output "FluentWay preview: http://127.0.0.1:5500/"

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart("/"))
            if ([string]::IsNullOrWhiteSpace($relativePath)) {
                $relativePath = "index.html"
            }

            $filePath = [IO.Path]::GetFullPath((Join-Path $root $relativePath))
            if (-not $filePath.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                $context.Response.StatusCode = 403
            } elseif (Test-Path -LiteralPath $filePath -PathType Leaf) {
                $extension = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
                $context.Response.ContentType = switch ($extension) {
                    ".html" { "text/html; charset=utf-8" }
                    ".css" { "text/css; charset=utf-8" }
                    ".js" { "application/javascript; charset=utf-8" }
                    ".json" { "application/json; charset=utf-8" }
                    ".png" { "image/png" }
                    ".jpg" { "image/jpeg" }
                    ".jpeg" { "image/jpeg" }
                    ".svg" { "image/svg+xml" }
                    ".woff" { "font/woff" }
                    ".woff2" { "font/woff2" }
                    default { "application/octet-stream" }
                }
                $bytes = [IO.File]::ReadAllBytes($filePath)
                $context.Response.ContentLength64 = $bytes.Length
                $context.Response.StatusCode = 200
                $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
            } else {
                $context.Response.StatusCode = 404
            }
        } finally {
            $context.Response.OutputStream.Close()
        }
    }
} finally {
    $listener.Stop()
}
