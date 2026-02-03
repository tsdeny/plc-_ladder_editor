# 🔒 PLC Ladder Editor Pro - PWA Package

**Copyright © 2025 - All Rights Reserved**  
**PROPRIETARY AND CONFIDENTIAL**

---

## 📦 Paket İçeriği

```
plc-ladder-pwa/
├── index.html              # Ana uygulama (Copyright korumalı)
├── manifest.json           # PWA manifest
├── service-worker.js       # Offline çalışma + Copyright
├── LICENSE                 # Yasal koruma metni
├── README.md               # Bu dosya
└── icons/                  # App icon'ları (sen ekleyeceksin)
    ├── icon-72.png
    ├── icon-96.png
    ├── icon-128.png
    ├── icon-144.png
    ├── icon-152.png
    ├── icon-192.png
    ├── icon-384.png
    └── icon-512.png
```

---

## 🚀 GitHub'a Yükleme Adımları

### 1️⃣ **Icon'ları Hazırla** (İLK ÖNCE BU!)

**Gerekli:**
- 1024x1024 PNG ana icon
- Online icon generator kullan: https://realfavicongenerator.net/

**Veya basit yol:**
```
# Tek bir icon'dan tüm boyutları oluştur
# ImageMagick kullan (macOS/Linux):
convert icon-1024.png -resize 72x72 icons/icon-72.png
convert icon-1024.png -resize 96x96 icons/icon-96.png
convert icon-1024.png -resize 128x128 icons/icon-128.png
convert icon-1024.png -resize 144x144 icons/icon-144.png
convert icon-1024.png -resize 152x152 icons/icon-152.png
convert icon-1024.png -resize 192x192 icons/icon-192.png
convert icon-1024.png -resize 384x384 icons/icon-384.png
convert icon-1024.png -resize 512x512 icons/icon-512.png
```

**Icon tasarım önerileri:**
- Basit ve temiz
- Mavi/yeşil tonları (PLC temalı)
- Ladder sembolü veya "PLC" harfleri
- Arka plan: Şeffaf veya solid

---

### 2️⃣ **GitHub Repository Oluştur**

1. GitHub.com'a git
2. "New repository" butonuna tıkla
3. **Repository name:** `plc-ladder-editor`
4. **Description:** `Professional PLC Ladder Logic Editor - PWA`
5. **Public** seç (GitHub Pages için gerekli)
6. ✅ "Add a README file" - KAPAT (biz zaten ekledik)
7. **"Create repository"**

---

### 3️⃣ **Dosyaları Yükle**

**Yöntem A: Web Arayüzü (Kolay)**

1. Repository sayfasında "Add file" → "Upload files"
2. Tüm dosyaları sürükle:
   - index.html
   - manifest.json
   - service-worker.js
   - LICENSE
   - README.md
   - icons/ klasörü (tüm PNG'ler)
3. Commit message: "Initial PWA release - Copyright protected"
4. "Commit changes"

**Yöntem B: Git Command Line**

```bash
# Repository'yi klonla
git clone https://github.com/KULLANICI_ADIN/plc-ladder-editor.git
cd plc-ladder-editor

# Dosyaları kopyala
cp -r /path/to/plc-ladder-pwa/* .

# Git'e ekle
git add .
git commit -m "Initial PWA release - Copyright protected"
git push origin main
```

---

### 4️⃣ **GitHub Pages Aktif Et**

1. Repository → **Settings**
2. Sol menüden **"Pages"**
3. **Source:** "Deploy from a branch"
4. **Branch:** `main` (veya `master`)
5. **Folder:** `/ (root)`
6. **Save**
7. ⏰ **5-10 dakika bekle**

---

### 5️⃣ **URL'ini Bul**

URL formatı:
```
https://KULLANICI_ADIN.github.io/plc-ladder-editor/
```

Örnek:
```
https://ahmetyilmaz.github.io/plc-ladder-editor/
```

---

## 📱 iOS'ta Kurulum (Kullanıcı İçin)

1. **Safari'de aç:** `https://KULLANICI_ADIN.github.io/plc-ladder-editor/`
2. **Paylaş butonuna** bas (kutucuktan çıkan ok)
3. **"Add to Home Screen"** seç
4. **İsim belirle:** "PLC Editor" (veya istediğin)
5. **Add** bas
6. ✅ **Home screen'de icon görünür!**
7. **App gibi aç:** Tam ekran, offline çalışır

---

## 🤖 Android'de Kurulum

1. **Chrome'da aç:** URL'i gir
2. **Menü** (3 nokta) → **"Add to Home screen"**
3. **Add** bas
4. ✅ **App gibi çalışır!**

---

## 🔒 Copyright Koruması

### **Kodda Ne Var?**

1. **Header Copyright:**
   ```html
   <!--
   ╔═══════════════════════════════════════════╗
   ║  COPYRIGHT PROTECTED - DO NOT COPY       ║
   ╚═══════════════════════════════════════════╝
   -->
   ```

2. **Console Warnings:**
   ```javascript
   ⚠️ COPYRIGHT PROTECTED
   © 2025 - All Rights Reserved
   Unauthorized copying is PROHIBITED
   ```

3. **Build Signature:**
   ```javascript
   __APP_SIGNATURE__ = 'PLC-LADDER-PRO-2025-ORIGINAL'
   __BUILD_ID__ = 'BUILD-20250203'
   ```

4. **Anti-debugging:**
   - DevTools algılama
   - Text selection engelleme
   - Right-click koruma (opsiyonel)

5. **LICENSE Dosyası:**
   - Yasal koruma metni
   - İhlal durumunda yasal hakkın kanıtı

---

## ⚖️ Birisi Kopyalarsa Ne Olur?

### **Senin Korumaların:**

1. ✅ **GitHub timestamp:** İlk yükleyenin senin olduğu kanıtı
2. ✅ **LICENSE dosyası:** Yasal koruma
3. ✅ **Copyright notices:** Her yerde uyarı
4. ✅ **Build ID:** Orijinal sürümü tanımlar

### **Kopyalayan Kişi:**

❌ Copyright notice'leri silerse: **Daha ağır suç**  
❌ Store'a yüklerse: **DMCA bildirimi yap**  
❌ Farklı isimle yayınlarsa: **Hala ihlal**

### **Store'da Korumaların:**

1. **App Store:** Senin Bundle ID'n benzersiz
2. **Google Play:** Senin Package Name'in benzersiz
3. **İhlal bildirimi:** Store kopyayı kaldırır
4. **DMCA:** GitHub timestamp kanıtın

---

## 🎯 Sonraki Adımlar

### **Şimdi:**
- ✅ Icon'ları hazırla
- ✅ GitHub'a yükle
- ✅ iOS/Android'de test et

### **Sonra:**
- ⏳ Domain al (opsiyonel): `plceditor.com`
- ⏳ Custom domain bağla (GitHub Pages)
- ⏳ Google Analytics ekle

### **Store İçin:**
- ⏳ Capacitor'a taşı (2-3 gün)
- ⏳ Developer hesapları aç
- ⏳ Store'a yükle

---

## 🆘 Sorun mu Var?

### **PWA çalışmıyor:**
```
- HTTPS olmalı (GitHub Pages otomatik)
- manifest.json erişilebilir olmalı
- Service worker kayıtlı olmalı
- F12 → Application → Service Workers kontrol et
```

### **iOS'ta icon görünmüyor:**
```
- icon-192.png var mı?
- Safari cache temizle
- Sayfayı yenile
- Add to Home Screen tekrar dene
```

### **Offline çalışmıyor:**
```
- İlk açılışta internet gerekli
- Service Worker install olmalı
- F12 → Application → Cache Storage kontrol et
```

---

## 📞 İletişim

Lisans soruları için: [YOUR_EMAIL@example.com]

**NOT:** Bu yazılım telif hakkı ile korunmaktadır.  
İzinsiz kullanım yasal işlem gerektirir.

---

**Son Güncelleme:** 3 Şubat 2025  
**Versiyon:** 1.0.0  
**Durum:** Production Ready 🚀
