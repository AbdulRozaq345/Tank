$title = 'M4 Sherman'
$search = [uri]::EscapeDataString($title)
$searchApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=$search&srnamespace=6&srwhat=text&srprop=&srlimit=1"
$resSearch = Invoke-RestMethod -Uri $searchApi -UseBasicParsing -ErrorAction Stop
Write-Host "Search result object:"; $resSearch | ConvertTo-Json -Depth 4 | Write-Host
if ($null -ne $resSearch.query -and $null -ne $resSearch.query.search -and $resSearch.query.search.Count -gt 0) {
    $fileTitle = $resSearch.query.search[0].title
    Write-Host "Found file title: $fileTitle"
    $infoApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&titles=" + [uri]::EscapeDataString($fileTitle)
    $resInfo = Invoke-RestMethod -Uri $infoApi -UseBasicParsing -ErrorAction Stop
    Write-Host "Info result object:"; $resInfo | ConvertTo-Json -Depth 5 | Write-Host
    if ($null -ne $resInfo.query -and $null -ne $resInfo.query.pages) {
        $pageProp = $resInfo.query.pages.PSObject.Properties[0]
        Write-Host "pageProp present: $([bool]($null -ne $pageProp))"
        $page = $pageProp.Value
        Write-Host "page contains imageinfo: $([bool]($null -ne $page.imageinfo))"
        if ($page.imageinfo) { Write-Host "Image URL:"; $page.imageinfo[0].url }
    }
} else {
    Write-Host "No search result"
}
