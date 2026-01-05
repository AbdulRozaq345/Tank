$title = 'M4 Sherman'
$search = [uri]::EscapeDataString($title)
$searchApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&list=search&srsearch=$search&srnamespace=6&srwhat=text&srprop=&srlimit=1"
$resSearch = Invoke-RestMethod -Uri $searchApi -UseBasicParsing -ErrorAction Stop
$fileTitle = $resSearch.query.search[0].title
$infoApi = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&titles=" + [uri]::EscapeDataString($fileTitle)
$resInfo = Invoke-RestMethod -Uri $infoApi -UseBasicParsing -ErrorAction Stop
$pageProp = $resInfo.query.pages.PSObject.Properties[0]
Write-Host "pageProp type: $($pageProp.GetType().FullName)"
Write-Host "pageProp name: $($pageProp.Name)"
Write-Host "title from pageProp.Value: $($pageProp.Value.title)"
Write-Host "imageurl: $($pageProp.Value.imageinfo[0].url)"
