$baseJsonPath = "src/Components/MateriTank/JenisJenis/Tank/MediumTank.json"
$outDir = "public/Media"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }

Write-Host "Loading $baseJsonPath"
$json = Get-Content -Raw -Path $baseJsonPath | ConvertFrom-Json

foreach ($item in $json.jenis_tanks) {
    $title = $item.judul
    Write-Host "Processing: $title"
    $query = [uri]::EscapeDataString($title)
    $searchApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=$query&srnamespace=6&srwhat=text&srlimit=1"
    try {
        $res = Invoke-RestMethod -Uri $searchApi -UseBasicParsing -ErrorAction Stop
    } catch {
        Write-Host "  Search API failed for: $title"
        continue
    }

    if ($res.query.search.Count -gt 0) {
        $fileTitle = $res.query.search[0].title
        Write-Host "  Found file page: $fileTitle"
        $fileTitleEnc = [uri]::EscapeDataString($fileTitle)
        $infoApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&titles=$fileTitleEnc&prop=imageinfo&iiprop=url"
        try {
            $info = Invoke-RestMethod -Uri $infoApi -UseBasicParsing -ErrorAction Stop
        } catch {
            Write-Host "  Info API failed for: $fileTitle"
            continue
        }

        $page = $info.query.pages.GetEnumerator() | Select-Object -First 1
        if ($null -ne $page.Value -and $page.Value.imageinfo) {
            $imageUrl = $page.Value.imageinfo[0].url
            $ext = [System.IO.Path]::GetExtension($imageUrl)
            if (-not $ext) { $ext = ".jpg" }
            $safeName = ($title -replace '[^A-Za-z0-9 ]','') -replace ' ','-'
            $outFileName = $safeName + $ext
            $outFilePath = Join-Path $outDir $outFileName
            Write-Host "  Downloading: $imageUrl -> $outFilePath"
            try {
                Invoke-WebRequest -Uri $imageUrl -OutFile $outFilePath -UseBasicParsing -ErrorAction Stop
            } catch {
                Write-Host "  Download failed for: $title"
                continue
            }
            $item.gambar = @("Media/$outFileName")
            $fileLink = $page.Value.title -replace ' ','_'
            $item.credits = @("https://commons.wikimedia.org/wiki/$fileLink")
        } else {
            Write-Host "  No imageinfo found for: $fileTitle"
        }
    } else {
        Write-Host "  No file page found in File: namespace for: $title"
    }
}

# Write updated JSON back to file
$json | ConvertTo-Json -Depth 10 | Set-Content -Path $baseJsonPath -Encoding UTF8
Write-Host "All done. MediumTank.json updated and images downloaded to $outDir."