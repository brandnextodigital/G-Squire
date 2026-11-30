Add-Type -AssemblyName System.IO.Compression.FileSystem

function Read-DocxText($filePath) {
    if (-not (Test-Path $filePath)) {
        Write-Host "File not found: $filePath"
        return
    }
    $zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $filePath))
    $entry = $zip.GetEntry('word/document.xml')
    $stream = $entry.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $xmlText = $reader.ReadToEnd()
    $stream.Close()
    $zip.Dispose()

    $xml = [xml]$xmlText
    $ns = New-Object System.Xml.XmlNamespaceManager($xml.NameTable)
    $ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')

    $paragraphs = $xml.SelectNodes('//w:p', $ns)
    $lines = @()
    foreach ($p in $paragraphs) {
        $texts = $p.SelectNodes('.//w:t', $ns)
        $pText = ''
        foreach ($t in $texts) {
            $pText += $t.InnerText
        }
        if ($pText.Trim()) {
            $lines += $pText.Trim()
        }
    }
    return $lines -join "`n"
}

$files = @(
    "AllProjects\G Square Golden Acre\G SQUARE GOLDEN ACRE.docx",
    "AllProjects\G Square Supremee\G SQUARE SUPREMEE.docx",
    "AllProjects\G Square Nandana\G_SQUARE_NANDANA.docx",
    "AllProjects\G Square Pearl County\G_SQUARE_PEARL_COUNTY_Updated.docx"
)

foreach ($f in $files) {
    Write-Host "=================================================="
    Write-Host "FILE: $f"
    Write-Host "=================================================="
    Read-DocxText $f
    Write-Host "`n"
}
