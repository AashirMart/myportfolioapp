#!/bin/bash
# ═══════════════════════════════════════════════════════════
#  AASHIR ABBAS — Android Keystore Generator
#  Run this ONCE on your PC to create your signing keystore
#  Keep the .jks file SAFE — you need it forever for updates
# ═══════════════════════════════════════════════════════════

echo "🔐 Generating Android Signing Keystore..."
echo ""

# Generate keystore
keytool -genkey -v \
  -keystore aashir-release-key.jks \
  -alias aashir-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -dname "CN=Muhammad Aashir Abbas, OU=Portfolio, O=AashirAbbas, L=Karachi, S=Sindh, C=PK" \
  -storepass AashirApp2024! \
  -keypass AashirApp2024!

echo ""
echo "✅ Keystore created: aashir-release-key.jks"
echo ""
echo "📋 Now encode it for GitHub Actions:"
echo ""

# Base64 encode for GitHub secret
base64 -w 0 aashir-release-key.jks > keystore-base64.txt
echo "✅ Base64 encoded keystore saved to: keystore-base64.txt"
echo ""
echo "════════════════════════════════════════════════"
echo "📌 ADD THESE TO GitHub → Settings → Secrets:"
echo "════════════════════════════════════════════════"
echo ""
echo "Secret name:  KEYSTORE_BASE64"
echo "Secret value: (contents of keystore-base64.txt)"
echo ""
echo "Secret name:  KEYSTORE_PASSWORD"
echo "Secret value: AashirApp2024!"
echo ""
echo "Secret name:  KEY_ALIAS"
echo "Secret value: aashir-key"
echo ""
echo "Secret name:  KEY_PASSWORD"
echo "Secret value: AashirApp2024!"
echo ""
echo "⚠️  IMPORTANT: Keep aashir-release-key.jks backed up safely!"
echo "    You cannot update your app without it!"
