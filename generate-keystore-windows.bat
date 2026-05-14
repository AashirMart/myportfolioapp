@echo off
REM ═══════════════════════════════════════════════════════════
REM  AASHIR ABBAS — Android Keystore Generator (Windows)
REM  Double-click this file to run, or run in Command Prompt
REM  Requires Java installed: https://adoptium.net
REM ═══════════════════════════════════════════════════════════

echo Generating Android Signing Keystore...
echo.

keytool -genkey -v ^
  -keystore aashir-release-key.jks ^
  -alias aashir-key ^
  -keyalg RSA ^
  -keysize 2048 ^
  -validity 10000 ^
  -dname "CN=Muhammad Aashir Abbas, OU=Portfolio, O=AashirAbbas, L=Karachi, S=Sindh, C=PK" ^
  -storepass AashirApp2024! ^
  -keypass AashirApp2024!

echo.
echo Keystore created: aashir-release-key.jks
echo.
echo Now encoding for GitHub Actions...
certutil -encode aashir-release-key.jks keystore-base64.txt

echo.
echo ================================================
echo ADD THESE TO GitHub Secrets (Settings^>Secrets):
echo ================================================
echo.
echo KEYSTORE_BASE64  = (contents of keystore-base64.txt)
echo KEYSTORE_PASSWORD = AashirApp2024!
echo KEY_ALIAS        = aashir-key
echo KEY_PASSWORD     = AashirApp2024!
echo.
echo IMPORTANT: Keep aashir-release-key.jks backed up!
echo.
pause
