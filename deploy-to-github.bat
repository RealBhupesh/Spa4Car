@echo off
cd /d "%~dp0"

echo Initializing git...
git init

echo Adding files...
git add .

echo Creating initial commit...
git commit -m "Initial commit: Spa 4 Cars luxury detailing website"

echo Adding remote...
git remote add origin https://github.com/RealBhupesh/Spa4Car.git

echo Setting main branch...
git branch -M main

echo Pushing to GitHub...
git push -u origin main

echo Done! Your site is now on GitHub.
pause
