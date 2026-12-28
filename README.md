# Replik yarışı

4 kişinin aynı anda oynadığı replik ve bilgi yarışı. Hayran yapımıdır, Gibi dizisiyle veya yapımcısıyla resmî bir bağı yoktur.

Oyna: https://zikirbaz.github.io/replik-yarisi/

## Kurulum

1. [Firebase konsolunda](https://console.firebase.google.com) ücretsiz bir proje aç.
2. **Authentication > Sign-in method** bölümünde **Anonymous** girişini aç.
3. **Realtime Database** oluştur, kilitli modda başlat. **Rules** sekmesine `database.rules.json` içeriğini yapıştırıp yayınla.
4. **Proje ayarları > Web uygulaması** bölümündeki `firebaseConfig` değerlerini `ayar.js` dosyasına yaz.
5. GitHub'da **Settings > Pages** altında `main` dalını ve `/ (root)` klasörünü seç.

`ayar.js` içindeki değerler gizli değildir. Service account anahtarını bu depoya koyma.

## Dosyalar

- `index.html`: oyun ve hazır sorular
- `baglanti.js`: Firebase bağlantısı
- `ayar.js`: proje ayarları
- `database.rules.json`: veritabanı güvenlik kuralları
