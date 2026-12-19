# Windows setup (PowerShell or VS Code terminal)

## 1. Check tools
```powershell
node -v
npm -v
git --version
```

Install Node.js LTS, Git and PostgreSQL if missing.

## 2. Backend
```powershell
cd backend
npm install
Copy-Item .env.example .env
```
Edit `backend/.env` and set your PostgreSQL username, password and database.
```powershell
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```
API health check: `http://localhost:4000/api/health`

## 3. Frontend (new terminal)
```powershell
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000`.

## 4. Git
After extracting the ZIP:
```powershell
git status
git branch -a
```
The ZIP includes a starter Git repository with feature branches. Connect your own GitHub remote only after creating a repository you control.
