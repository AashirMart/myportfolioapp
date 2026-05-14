# 📱 Aashir Abbas Portfolio — Android App
## Complete Build Guide (APK + AAB for Play Store)

---

## ⚡ FASTEST METHOD: GitHub Actions (No Android Studio Needed!)

This builds your APK automatically in the cloud. **Free, no setup on your PC.**

### Step 1 — Upload to GitHub
1. Go to **github.com** → Sign in (or create free account)
2. Click **"New repository"** → Name it `aashir-portfolio-app`
3. Make it **Public** (free for Actions)
4. Upload ALL files from this folder to the repo

### Step 2 — Add Signing Secrets (for signed APK)
> Skip this for now if you just want a debug APK to test. Debug APK is built automatically without any secrets.

On your PC (Windows PowerShell or Mac/Linux Terminal), run:
```bash
# Install Java first if not installed: https://adoptium.net
keytool -genkey -v -keystore aashir-release-key.jks -alias aashir-key -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Muhammad Aashir Abbas, OU=Portfolio, O=AashirAbbas, L=Karachi, S=Sindh, C=PK" -storepass AashirApp2024! -keypass AashirApp2024!

# Then encode it:
# Windows: certutil -encode aashir-release-key.jks keystore-base64.txt
# Mac/Linux: base64 -w 0 aashir-release-key.jks > keystore-base64.txt
```

Then in GitHub → Your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret Name | Value |
|-------------|-------|
| `KEYSTORE_BASE64` | Contents of `keystore-base64.txt` |
| `KEYSTORE_PASSWORD` | `AashirApp2024!` |
| `KEY_ALIAS` | `aashir-key` |
| `KEY_PASSWORD` | `AashirApp2024!` |

### Step 3 — Trigger the Build
- Push any change to the repo, OR
- Go to **Actions** tab → **"Build Android APK & AAB"** → **"Run workflow"**

### Step 4 — Download Your APK/AAB
1. Click on the completed workflow run (green ✅)
2. Scroll to **Artifacts** at the bottom
3. Download:
   - **AashirAbbas-Debug-APK** → Install directly on your phone for testing
   - **AashirAbbas-Release-APK** → Signed APK (sideload/share)
   - **AashirAbbas-Release-AAB-PlayStore** → Upload to Google Play Store

**Build time: ~8–12 minutes** ⏱️

---

## 🖥️ LOCAL BUILD (If you want to build on your own PC)

### Requirements
- Node.js 18+ → https://nodejs.org
- Android Studio → https://developer.android.com/studio
- Java 17 → https://adoptium.net

### Commands
```bash
# 1. Install dependencies
npm install

# 2. Add Android platform
npx cap add android

# 3. Sync web files into Android project  
npx cap sync android

# 4. Open in Android Studio (then Build → Generate Signed Bundle/APK)
npx cap open android
```

### In Android Studio:
- **Build → Generate Signed Bundle / APK**
- Choose **APK** (for direct install) or **Android App Bundle** (for Play Store)
- Use the keystore from `android-signing/generate-keystore.sh`
- Select **release** build variant
- Click **Finish** → APK saved to `android/app/release/`

---

## 🏪 Publishing to Google Play Store

1. Create Google Play Developer account: https://play.google.com/console
   - One-time fee: **$25 USD**
2. Create new app → Fill in details
3. Upload the **AAB file** (not APK) from GitHub Actions artifacts
4. Fill in store listing:
   - **App name**: Aashir Abbas — Digital Excellence
   - **Category**: Business / Portfolio
   - **Description**: Use the hero tagline from your website
5. Add screenshots (take from your phone after installing debug APK)
6. Submit for review → Usually approved in **1–3 days**

---

## 📁 Project Structure

```
aashir-android-app/
├── www/                          ← Your web app files
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .github/
│   └── workflows/
│       └── build-android.yml    ← Auto-build workflow
├── android-signing/
│   └── generate-keystore.sh    ← Keystore generator script
├── capacitor.config.json        ← Capacitor settings
├── package.json                 ← Node dependencies
└── README.md                    ← This file
```

---

## ❓ Troubleshooting

**Build fails with "SDK not found"**
→ The GitHub Actions workflow sets up the SDK automatically. No action needed.

**App crashes on phone**
→ Use the debug APK first. Check `adb logcat` for errors.

**WhatsApp links not working in app**
→ Add to `capacitor.config.json` under `android`: `"allowMixedContent": true` (already done)

**Play Store rejects AAB**
→ Make sure you used the same keystore for all uploads. Never change keystores after first upload.

---

## 📞 App Details
- **Package ID**: `com.aashirabbas.portfolio`
- **Version**: 1.0.0
- **Min Android**: 5.1 (API 22)
- **Target Android**: 14 (API 34)
- **Developer**: Muhammad Aashir Abbas

---

*Built with Capacitor 5 + Your Portfolio Website*
