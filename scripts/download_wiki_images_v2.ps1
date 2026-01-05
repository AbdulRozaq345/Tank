$baseJsonPath = "src/Components/MateriTank/JenisJenis/Tank/MediumTank.json"
$outDir = "public/Media"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }

Write-Host "Loading $baseJsonPath"
$json = Get-Content -Raw -Path $baseJsonPath | ConvertFrom-Json

foreach ($item in $json.jenis_tanks) {
    $title = $item.judul
    Write-Host "Processing: $title"
    $search = [uri]::EscapeDataString($title)
    # First search for File pages matching the title (namespace 6)
    $searchApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=$search&srnamespace=6&srwhat=text&srprop=&srlimit=1"
    try {
        $resSearch = Invoke-RestMethod -Uri $searchApi -UseBasicParsing -ErrorAction Stop
    } catch {
        Write-Host "  Search request failed for: $title"
        continue
    }

    if ($null -ne $resSearch.query -and $null -ne $resSearch.query.search -and $resSearch.query.search.Count -gt 0) {
        $fileTitle = $resSearch.query.search[0].title
        # Now query imageinfo for the found File title
        $infoApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&titles=" + [uri]::EscapeDataString($fileTitle)
        try {
            $resInfo = Invoke-RestMethod -Uri $infoApi -UseBasicParsing -ErrorAction Stop
        } catch {
            Write-Host "  Info request failed for: $fileTitle"
            continue
        }
        if ($null -ne $res.query -and $null -ne $res.query.pages) {
            $pagesObj = $res.query.pages
            $prop = $pagesObj.PSObject.Properties | Select-Object -First 1
            if ($prop) {
                $page = $pagesObj.$($prop.Name)
            } else {
                $page = $pagesObj
            }
            if ($null -ne $page -and $page.imageinfo) {
                $imageUrl = $page.imageinfo[0].url
                $ext = [System.IO.Path]::GetExtension($imageUrl)
                if (-not $ext) { $ext = ".jpg" }
                $safeName = ($title -replace '[^A-Za-z0-9 ]','') -replace ' ','-'
                $outFileName = $safeName + $ext
                $outFilePath = Join-Path $outDir $outFileName
                # avoid overwriting existing files
                if (Test-Path $outFilePath) {
                    $i = 1
                    while (Test-Path (Join-Path $outDir ("$safeName-$i" + $ext))) { $i++ }
                    $outFileName = "$safeName-$i$ext"
                    $outFilePath = Join-Path $outDir $outFileName
                }
                Write-Host "  Downloading: $imageUrl -> $outFilePath"
                try {
                    Invoke-WebRequest -Uri $imageUrl -OutFile $outFilePath -UseBasicParsing -ErrorAction Stop
                } catch {
                    Write-Host "  Download failed for: $title ($($_.Exception.Message))"
                    continue
                }
                $item.gambar = @("Media/$outFileName")
                $fileLink = $fileTitle -replace ' ','_'
                $item.credits = @("https://commons.wikimedia.org/wiki/$fileLink")
            } else {
                Write-Host "  No imageinfo in page for: $title"
            }
            Start-Sleep -Milliseconds 300
        } else {
            Write-Host "  No file page found for info: $fileTitle"
        }
    } else {
        Write-Host "  No file page found for: $title"
    }
}

$json | ConvertTo-Json -Depth 10 | Set-Content -Path $baseJsonPath -Encoding UTF8
Write-Host "Done v2."