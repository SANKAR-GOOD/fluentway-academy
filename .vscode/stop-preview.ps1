$targets = Get-CimInstance Win32_Process | Where-Object {
    $_.CommandLine -like "*\.vscode\serve.ps1*"
}

foreach ($target in $targets) {
    Stop-Process -Id $target.ProcessId -Force
}

if (-not $targets) {
    Write-Output "No FluentWay preview server is running."
}
