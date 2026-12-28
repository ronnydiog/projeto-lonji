$raiz = [IO.Path]::GetFullPath($PSScriptRoot)
$tipos = @{ ".html"="text/html; charset=utf-8"; ".css"="text/css"; ".js"="text/javascript; charset=utf-8"; ".png"="image/png"; ".jpg"="image/jpeg" }
$servidor = New-Object Net.HttpListener
$servidor.Prefixes.Add("http://localhost:8000/")
$servidor.Start()
Start-Process "http://localhost:8000/"
Write-Host "Site no ar. Feche esta janela para encerrar."
while ($servidor.IsListening) {
  $pedido = $servidor.GetContext()
  $nome = [Uri]::UnescapeDataString($pedido.Request.Url.AbsolutePath).TrimStart("/")
  if (-not $nome) { $nome = "index.html" }
  $arquivo = [IO.Path]::GetFullPath((Join-Path $raiz $nome))
  $resposta = $pedido.Response
  try {
    if ($arquivo.StartsWith($raiz) -and (Test-Path -LiteralPath $arquivo -PathType Leaf)) {
      $tipo = $tipos[[IO.Path]::GetExtension($arquivo)]
      if ($tipo) { $resposta.ContentType = $tipo }
      $bytes = [IO.File]::ReadAllBytes($arquivo)
      $resposta.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $resposta.StatusCode = 404 }
  } catch {}
  $resposta.Close()
}
