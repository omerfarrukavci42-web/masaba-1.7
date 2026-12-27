@echo off
chcp 65001 >nul
echo MasaBasi v17 - GitHub 100 dosya sinirini asan toplu yukleme araci
git add .
git commit -m "MasaBasi v17: Masa ustu kronometre, Pomodoro kontrolleri ve dikey/yatay senkronizasyon"
git push
echo Tamamlandi!
pause
