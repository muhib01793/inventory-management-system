# Copy the backend environment template.
if (!(Test-Path "backend/.env")) {
  Copy-Item "backend/.env.example" "backend/.env"
  Write-Host "Created backend/.env. Edit your PostgreSQL password before running migrations."
} else {
  Write-Host "backend/.env already exists; left unchanged."
}
