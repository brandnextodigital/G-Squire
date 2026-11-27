Add-Type -AssemblyName System.IO.Compression.FileSystem

function Read-Docx([string]$filePath) {
    $fullPath = (Resolve-Path $filePath).Path
    $zip = [System.IO.Compression.ZipFile]::OpenRead($fullPath)
    $entry = $zip.GetEntry('word/document.xml')
    $stream = $entry.Open()
    $reader = New-Object System.IO.StreamReader($stream)
    $rawXml = $reader.ReadToEnd()
    $reader.Close()
    $stream.Close()
    $zip.Dispose()
    
    # Strip XML tags to get raw text
    $text = $rawXml -replace '<[^>]+>', ' ' -replace '&amp;', '&' -replace '&lt;', '<' -replace '&gt;', '>' -replace '&quot;', '"' -replace '\s+', ' '
    return $text.Trim()
}

Write-Output "=== VAIGAI CREST ==="
Read-Docx "AllProjects\G Square Vaigai Crest\G SQUARE VAIGAI CREST.docx"

Write-Output "`n=== TVS ==="
Read-Docx "AllProjects\G Square TVS\G SQUARE TVS.docx"

Write-Output "`n=== BLUE HILLS ==="
Read-Docx "AllProjects\G Square Blue Hills\G SQUARE BLUE HILLS.docx"
