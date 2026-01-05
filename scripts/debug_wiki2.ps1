$title = 'M4 Sherman'
$search = [uri]::EscapeDataString($title)
$searchApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=$search&srnamespace=6&srwhat=text&srprop=&srlimit=1"
$resSearch = Invoke-RestMethod -Uri $searchApi -UseBasicParsing -ErrorAction Stop
$fileTitle = $resSearch.query.search[0].title
$infoApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&titles=" + [uri]::EscapeDataString($fileTitle)
$resInfo = Invoke-RestMethod -Uri $infoApi -UseBasicParsing -ErrorAction Stop
Write-Host "Type of pages:"; $resInfo.query.pages.GetType().FullName
Write-Host "Pages Properties via Get-Member:"; $resInfo.query.pages | Get-Member -MemberType NoteProperty | Format-Table -AutoSize
Write-Host "PSObject.Properties count:"; $resInfo.query.pages.PSObject.Properties.Count
Write-Host "Attempting enumerator..."
try {
    $enum = $resInfo.query.pages.GetEnumerator()
    Write-Host "Enumerator obtained."; $enum
} catch {
    Write-Host "Enumerator failed: $_"
}

Write-Host "Dump pages object:"; $resInfo.query.pages | ConvertTo-Json -Depth 5 | Write-Host
