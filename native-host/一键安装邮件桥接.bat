@echo off
chcp 65001 >nul
echo ============================================
echo   简填 Pro - Windows 邮件待办本地桥接一键安装
echo ============================================
powershell -ExecutionPolicy Bypass -File "%~dp0install-windows.ps1"
echo.
pause
