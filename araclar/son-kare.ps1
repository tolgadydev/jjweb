# Bir videonun ilk ya da son karesini PNG olarak çıkarır (kare zinciri için).
# Kullanım:
#   .\araclar\son-kare.ps1 oyun\videolar\K21.mp4 kareler\F21.png
#   .\araclar\son-kare.ps1 oyun\videolar\K21.mp4 kareler\F20-kontrol.png -Ilk
# Gerekli: ffmpeg  (winget install Gyan.FFmpeg)
param(
  [Parameter(Mandatory)][string]$Video,
  [Parameter(Mandatory)][string]$Cikis,
  [switch]$Ilk
)
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Error "ffmpeg bulunamadı. Kurulum: winget install Gyan.FFmpeg"; exit 1
}
New-Item -ItemType Directory -Force (Split-Path $Cikis) | Out-Null
if ($Ilk) {
  ffmpeg -y -loglevel error -i $Video -frames:v 1 $Cikis
} else {
  # Son 0.1 sn'ye atla ve en son kodu çözülen kareyi yaz
  ffmpeg -y -loglevel error -sseof -0.1 -i $Video -update 1 -q:v 1 $Cikis
}
if ($LASTEXITCODE -eq 0) { Write-Host "Kare yazıldı: $Cikis" }
