<div align="center">

# Dentiq

**TR** | [EN](#-dentiq---oral--dental-health-tracker)

Ağız ve diş sağlığınızı takip etmenizi sağlayan modern, tam kapsamlı bir web uygulaması.

![.NET](https://img.shields.io/badge/.NET_8-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Dentiq — Ağız ve Diş Sağlığı Takip Uygulaması

### Özellikler

- **Hedef Yönetimi** — Günlük, haftalık, aylık diş bakım hedefleri oluşturun ve takip edin
- **Kayıt Girişi** — Hedeflerinize ait bakım kayıtlarını süre ve tarih bilgisiyle ekleyin
- **Son 7 Gün Özeti** — Geçen haftaki aktivitelerinizi tablo halinde görüntüleyin
- **Notlar** — Diş sağlığınızla ilgili serbest metin notları ve fotoğraf ekleyin
- **Dashboard** — Hedef ve tamamlanma istatistiklerini anlık görüntüleyin
- **Profil Yönetimi** — Kişisel bilgi ve şifre güncelleme
- **JWT Kimlik Doğrulama** — Güvenli oturum açma, kayıt ve şifre sıfırlama
- **Dark / Light Mode** — Sistem genelinde tema geçişi
- **Çoklu Dil** — Türkçe ve İngilizce dil desteği (i18n)
- **PWA** — Mobil cihazlara yüklenebilir uygulama

> **Güvenlik Notu:** `appsettings.json` içindeki veritabanı şifresi, JWT secret key ve diğer yapılandırma değerleri yalnızca yerel geliştirme ortamı içindir. Bu proje Docker üzerinde lokal olarak çalışacak şekilde tasarlanmıştır; herhangi bir değer gerçek/production ortamına ait değildir. Production deployment söz konusu olduğunda tüm hassas değerlerin environment variable veya secret manager aracılığıyla yönetilmesi gerekir.

### Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Backend | .NET 8 ASP.NET Core Web API |
| ORM | Entity Framework Core |
| Veritabanı | PostgreSQL 16 |
| Cache | Redis 7 |
| Frontend | React 19, TypeScript |
| UI | PrimeReact, PrimeFlex |
| Kimlik Doğrulama | JWT Bearer Token |
| Container | Docker, Docker Compose |

### Mimari

```
backend/
  DentalHealthTracker.Core/         # Entity'ler, DTO'lar, Interface'ler
  DentalHealthTracker.DataAccess/   # EF Core, Repository Pattern
  DentalHealthTracker.Business/     # Service katmanı, iş mantığı
  DentalHealthTracker.API/          # Controller'lar, Middleware
  DentalHealthTracker.Tests/        # Unit testler

frontend/
  src/pages/                        # Sayfa bileşenleri
  src/components/                   # Ortak bileşenler, layout
  src/context/                      # Auth ve Theme context
  src/services/                     # API istemcisi
  src/i18n/                         # TR/EN çeviri dosyaları
```

### Kurulum ve Çalıştırma

**Gereksinim:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
# Repoyu klonlayın
git clone https://github.com/kullanici/dentiq.git
cd dentiq

# Uygulamayı başlatın (ilk seferinde 3-5 dk sürebilir)
./start.sh

# veya manuel
docker compose -f docker-compose.prod.yml up --build -d
```

### Erişim

| Servis | URL |
|--------|-----|
| Frontend | http://localhost:3000 |
| API | http://localhost:5062 |
| Swagger | http://localhost:5062/swagger |

### Durdurma

```bash
# Uygulamayı durdur
docker compose -f docker-compose.prod.yml down

# Uygulamayı ve verileri sil
docker compose -f docker-compose.prod.yml down -v
```

---

<div align="center">

[TR](#dentiq--ağız-ve-diş-sağlığı-takip-uygulaması) | **EN**

A modern, full-stack web application for tracking your oral and dental health.

</div>

## Dentiq — Oral & Dental Health Tracker

### Features

- **Goal Management** — Create and track daily, weekly, and monthly dental care goals
- **Entry Logging** — Add care records for your goals with duration and date
- **Last 7 Days Summary** — View your past week's activity in a table
- **Notes** — Add free-text notes and photos related to your dental health
- **Dashboard** — View real-time goal and completion statistics
- **Profile Management** — Update personal info and password
- **JWT Authentication** — Secure login, registration and password reset
- **Dark / Light Mode** — System-wide theme switching
- **Multi-language** — Turkish and English language support (i18n)
- **PWA** — Installable on mobile devices

> **Security Note:** The database password, JWT secret key and other configuration values in `appsettings.json` are intended for local development only. This project is designed to run locally via Docker; none of these values belong to a real production environment. In a production deployment, all sensitive values should be managed through environment variables or a secret manager.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | .NET 8 ASP.NET Core Web API |
| ORM | Entity Framework Core |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Frontend | React 19, TypeScript |
| UI | PrimeReact, PrimeFlex |
| Authentication | JWT Bearer Token |
| Container | Docker, Docker Compose |

### Architecture

```
backend/
  DentalHealthTracker.Core/         # Entities, DTOs, Interfaces
  DentalHealthTracker.DataAccess/   # EF Core, Repository Pattern
  DentalHealthTracker.Business/     # Service layer, business logic
  DentalHealthTracker.API/          # Controllers, Middleware
  DentalHealthTracker.Tests/        # Unit tests

frontend/
  src/pages/                        # Page components
  src/components/                   # Shared components, layout
  src/context/                      # Auth and Theme context
  src/services/                     # API client
  src/i18n/                         # TR/EN translation files
```

### Setup & Running

**Requirement:** [Docker Desktop](https://www.docker.com/products/docker-desktop/)

```bash
# Clone the repository
git clone https://github.com/username/dentiq.git
cd dentiq

# Start the application (first run may take 3-5 minutes)
./start.sh

# or manually
docker compose -f docker-compose.prod.yml up --build -d
```

### Access

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| API | http://localhost:5062 |
| Swagger | http://localhost:5062/swagger |

### Stopping

```bash
# Stop the application
docker compose -f docker-compose.prod.yml down

# Stop and remove all data
docker compose -f docker-compose.prod.yml down -v
```
