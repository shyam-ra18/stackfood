$files = @(
    "src\pages\wishlist\index.js",
    "src\pages\tracking\index.js",
    "src\pages\tracking\details.js",
    "src\pages\terms-and-conditions\index.js",
    "src\pages\store-registration\index.js",
    "src\pages\shipping-policy\index.js",
    "src\pages\search\index.js",
    "src\pages\restaurant-registration\index.js",
    "src\pages\restaurant\popular\index.js",
    "src\pages\restaurant\latest\index.js",
    "src\pages\restaurant\index.js",
    "src\pages\refund-policy\index.js",
    "src\pages\recently-view-restaurant\index.js",
    "src\pages\rate-and-review\details.js",
    "src\pages\privacy-policy\index.js",
    "src\pages\order-history\index.js",
    "src\pages\order-history\details.js",
    "src\pages\maintenance.js",
    "src\pages\interest\index.js",
    "src\pages\home\index.js",
    "src\pages\help-and-support\index.js",
    "src\pages\deliveryman-registration\index.js",
    "src\pages\cuisines\index.js",
    "src\pages\cuisines\details.js",
    "src\pages\categories\index.js",
    "src\pages\campaigns\index.js",
    "src\pages\campaigns\details.js",
    "src\pages\cancellation-policy\index.js",
    "src\pages\checkout\index.js"
)

foreach ($file in $files) {
    $filePath = Join-Path $PSScriptRoot $file
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        $oldPattern = "const \{ configData: reduxConfigData \} = useSelector\(\(state\) => state\.global\)"
        $newPattern = "const globalState = useSelector((state) => state.global)`n    const reduxConfigData = globalState?.configData"
        
        if ($content -match [regex]::Escape($oldPattern)) {
            $content = $content -replace [regex]::Escape($oldPattern), $newPattern
            Set-Content -Path $filePath -Value $content -NoNewline
            Write-Host "Fixed: $file"
        }
    }
}

Write-Host "All files processed!"
