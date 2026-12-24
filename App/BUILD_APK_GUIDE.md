# 📦 Building APK with Android Studio - Complete Guide

## 🎯 Overview

This guide will help you build a production-ready APK for your School Management mobile app using Android Studio and Gradle.

---

## 📋 Prerequisites

### **1. Required Software:**
- ✅ Android Studio (latest version)
- ✅ Node.js (v16+)
- ✅ Java JDK 17 or higher
- ✅ Android SDK (API 34 recommended)

### **2. Verify Installation:**
```bash
# Check Node.js
node --version

# Check Java
java -version

# Check Android SDK
echo $ANDROID_HOME
```

---

## 🏗️ Project Configuration

### **Current Setup:**
- **Package Name**: `com.arul8270.schoolmanagement`
- **Version Code**: 1
- **Version Name**: 1.0.0
- **Min SDK**: 23 (Android 6.0)
- **Target SDK**: 34 (Android 14)
- **Compile SDK**: 34

---

## 🚀 Method 1: Build APK Using Command Line (Recommended)

### **Step 1: Navigate to App Directory**
```bash
cd /Users/arul/school_management/App
```

### **Step 2: Install Dependencies**
```bash
# Install npm packages
npm install

# Install Expo prebuild packages
npx expo install
```

### **Step 3: Prebuild Android Native Code**
```bash
# Generate native Android project
npx expo prebuild --platform android

# This updates the android folder with latest config
```

### **Step 4: Build Debug APK**
```bash
# Navigate to android directory
cd android

# Build debug APK
./gradlew assembleDebug

# Or on Windows:
# gradlew.bat assembleDebug
```

**Output Location:**
```
/Users/arul/school_management/App/android/app/build/outputs/apk/debug/app-debug.apk
```

### **Step 5: Build Release APK (Production)**
```bash
# Build release APK
./gradlew assembleRelease

# Or on Windows:
# gradlew.bat assembleRelease
```

**Output Location:**
```
/Users/arul/school_management/App/android/app/build/outputs/apk/release/app-release.apk
```

---

## 🎨 Method 2: Build APK Using Android Studio GUI

### **Step 1: Open Project in Android Studio**

1. Launch Android Studio
2. Click **"Open"**
3. Navigate to: `/Users/arul/school_management/App/android`
4. Click **"Open"**
5. Wait for Gradle sync to complete

### **Step 2: Configure Build Variant**

1. Click **"Build"** → **"Select Build Variant"**
2. Choose variant:
   - **debug** - For testing
   - **release** - For production

### **Step 3: Generate Signed APK**

#### **Option A: Using Debug Keystore (Testing)**

1. Click **"Build"** → **"Build Bundle(s) / APK(s)"** → **"Build APK(s)"**
2. Wait for build to complete
3. Click **"locate"** in the notification
4. APK will be at: `app/build/outputs/apk/debug/app-debug.apk`

#### **Option B: Using Release Keystore (Production)**

1. Click **"Build"** → **"Generate Signed Bundle / APK"**
2. Select **"APK"** → Click **"Next"**
3. Create or select keystore:

**If creating new keystore:**
```
- Click "Create new..."
- Key store path: /Users/arul/school_management/App/android/app/my-release-key.keystore
- Password: YOUR_PASSWORD (Remember this!)
- Key alias: school-management-key
- Key password: YOUR_PASSWORD
- Validity: 25 years
- Certificate info: Fill in your details
```

4. Select Build Variant: **release**
5. Signature Versions: Check both **V1** and **V2**
6. Click **"Finish"**

**Output Location:**
```
/Users/arul/school_management/App/android/app/release/app-release.apk
```

---

## 🔐 Configuring Release Signing (Production)

### **Step 1: Generate Release Keystore**

```bash
cd /Users/arul/school_management/App/android/app

keytool -genkeypair -v -storetype PKCS12 \
  -keystore my-release-key.keystore \
  -alias school-management-key \
  -keyalg RSA -keysize 2048 -validity 10000
```

**You'll be prompted for:**
- Keystore password
- Key password
- Your name and organization details

**⚠️ IMPORTANT: Keep this keystore file safe! You'll need it for future app updates.**

### **Step 2: Update gradle.properties**

Add to `/Users/arul/school_management/App/android/gradle.properties`:

```properties
MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
MYAPP_RELEASE_KEY_ALIAS=school-management-key
MYAPP_RELEASE_STORE_PASSWORD=YOUR_STORE_PASSWORD
MYAPP_RELEASE_KEY_PASSWORD=YOUR_KEY_PASSWORD
```

### **Step 3: Update app/build.gradle**

Edit `/Users/arul/school_management/App/android/app/build.gradle`:

Replace the `signingConfigs` section:

```gradle
signingConfigs {
    debug {
        storeFile file('debug.keystore')
        storePassword 'android'
        keyAlias 'androiddebugkey'
        keyPassword 'android'
    }
    release {
        if (project.hasProperty('MYAPP_RELEASE_STORE_FILE')) {
            storeFile file(MYAPP_RELEASE_STORE_FILE)
            storePassword MYAPP_RELEASE_STORE_PASSWORD
            keyAlias MYAPP_RELEASE_KEY_ALIAS
            keyPassword MYAPP_RELEASE_KEY_PASSWORD
        }
    }
}

buildTypes {
    debug {
        signingConfig signingConfigs.debug
    }
    release {
        signingConfig signingConfigs.release  // Changed from debug
        shrinkResources (findProperty('android.enableShrinkResourcesInReleaseBuilds')?.toBoolean() ?: false)
        minifyEnabled enableProguardInReleaseBuilds
        proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        crunchPngs (findProperty('android.enablePngCrunchInReleaseBuilds')?.toBoolean() ?: true)
    }
}
```

### **Step 4: Build Signed Release APK**

```bash
cd /Users/arul/school_management/App/android
./gradlew assembleRelease
```

---

## 📊 Build Variants Explained

| Variant | Purpose | Signing | Size | Use Case |
|---------|---------|---------|------|----------|
| **debug** | Development | Debug keystore | Larger | Local testing |
| **release** | Production | Release keystore | Smaller | Play Store/Distribution |

---

## 🧪 Testing the APK

### **Method 1: Install on Connected Device**

```bash
# List connected devices
adb devices

# Install APK
adb install /Users/arul/school_management/App/android/app/build/outputs/apk/debug/app-debug.apk

# Or for release
adb install /Users/arul/school_management/App/android/app/build/outputs/apk/release/app-release.apk
```

### **Method 2: Transfer and Install Manually**

1. Transfer APK to device (email, USB, cloud)
2. On device: Enable **"Install from Unknown Sources"**
3. Tap APK file to install

---

## 🔧 Common Build Issues & Solutions

### **Issue 1: Gradle Build Failed**

```bash
# Clean build
cd /Users/arul/school_management/App/android
./gradlew clean

# Rebuild
./gradlew assembleDebug
```

### **Issue 2: Out of Memory Error**

Edit `android/gradle.properties`:
```properties
org.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=1024m
```

### **Issue 3: SDK Not Found**

```bash
# Set Android SDK path
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### **Issue 4: Node Modules Issue**

```bash
cd /Users/arul/school_management/App
rm -rf node_modules
npm install
npx expo prebuild --platform android --clean
```

### **Issue 5: Duplicate Classes Error**

Add to `android/app/build.gradle`:
```gradle
android {
    packagingOptions {
        pickFirst 'lib/x86/libc++_shared.so'
        pickFirst 'lib/x86_64/libc++_shared.so'
        pickFirst 'lib/armeabi-v7a/libc++_shared.so'
        pickFirst 'lib/arm64-v8a/libc++_shared.so'
    }
}
```

---

## 📈 Optimizing APK Size

### **1. Enable ProGuard (Minification)**

Edit `android/gradle.properties`:
```properties
android.enableProguardInReleaseBuilds=true
android.enableShrinkResourcesInReleaseBuilds=true
android.enablePngCrunchInReleaseBuilds=true
```

### **2. Enable App Bundle (AAB)**

```bash
# Build AAB instead of APK (smaller, required for Play Store)
cd android
./gradlew bundleRelease

# Output: app/build/outputs/bundle/release/app-release.aab
```

### **3. Split APKs by Architecture**

Edit `android/app/build.gradle`:
```gradle
android {
    splits {
        abi {
            enable true
            reset()
            include "armeabi-v7a", "arm64-v8a", "x86", "x86_64"
            universalApk false
        }
    }
}
```

---

## 🚀 Quick Build Commands

### **Debug Build:**
```bash
cd /Users/arul/school_management/App/android
./gradlew clean assembleDebug
```

### **Release Build:**
```bash
cd /Users/arul/school_management/App/android
./gradlew clean assembleRelease
```

### **Build All Variants:**
```bash
./gradlew assemble
```

### **View Build Info:**
```bash
./gradlew app:dependencies
./gradlew -v  # Gradle version
```

---

## 📦 Output Locations

After successful build:

### **Debug APK:**
```
/Users/arul/school_management/App/android/app/build/outputs/apk/debug/app-debug.apk
```

### **Release APK:**
```
/Users/arul/school_management/App/android/app/build/outputs/apk/release/app-release.apk
```

### **Release AAB:**
```
/Users/arul/school_management/App/android/app/build/outputs/bundle/release/app-release.aab
```

---

## 🎯 Build Checklist

Before building production APK:

- [ ] Update version in `app.json` and `build.gradle`
- [ ] Set production API URL
- [ ] Test all features on debug build
- [ ] Generate release keystore
- [ ] Configure signing in `build.gradle`
- [ ] Enable ProGuard (optional)
- [ ] Test release build before distribution
- [ ] Backup keystore file securely

---

## 📱 Distribution Options

### **1. Direct Installation**
- Share APK file directly
- Users enable "Unknown Sources"
- Install manually

### **2. Google Play Store**
- Requires AAB format (not APK)
- Need Developer Account ($25 one-time)
- Submit via Play Console

### **3. Other App Stores**
- Amazon Appstore
- Samsung Galaxy Store
- APKPure, APKMirror

---

## 🔒 Security Best Practices

1. **Never commit keystore files** to version control
2. **Store passwords securely** (use environment variables)
3. **Enable code obfuscation** (ProGuard)
4. **Use release signing** for production
5. **Backup keystore** in multiple secure locations

---

## 📊 Build Performance Tips

```bash
# Enable build cache
org.gradle.caching=true

# Enable parallel builds
org.gradle.parallel=true

# Use Gradle daemon
org.gradle.daemon=true

# Increase memory
org.gradle.jvmargs=-Xmx4096m
```

Add these to `android/gradle.properties`

---

## 🎓 Additional Resources

- [React Native Documentation](https://reactnative.dev/docs/signed-apk-android)
- [Android Studio Guide](https://developer.android.com/studio/build)
- [Expo Build Documentation](https://docs.expo.dev/build/introduction/)
- [Gradle Build Tool](https://gradle.org/guides/)

---

## ✅ Quick Start Summary

```bash
# 1. Navigate to project
cd /Users/arul/school_management/App

# 2. Prebuild (if needed)
npx expo prebuild --platform android

# 3. Navigate to android
cd android

# 4. Build APK
./gradlew assembleDebug

# 5. Find APK
# Location: app/build/outputs/apk/debug/app-debug.apk

# 6. Install on device
adb install app/build/outputs/apk/debug/app-debug.apk
```

**That's it! Your APK is ready!** 🎉

---

**Last Updated**: November 2025
**Status**: ✅ Ready to Build

