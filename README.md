# TaskFlow API

Görev ve Proje Yönetim Sistemi için **Node.js + Express.js** ile geliştirilmiş bir REST API.
Görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme (CRUD) işlemlerini destekler.
Tüm istekler bir **logger middleware** ile kayıt altına alınır.

## Kullanılan Teknolojiler

- Node.js (v18 veya üzeri)
- Express.js
- Veri saklama: JSON dosyası (`src/data/tasks.json`)
- Test: Postman

## Kurulum

### 1. Projeyi indirin

```bash
git clone https://github.com/muhammedisaozer/software-persona-backend-gelistirme.git
cd software-persona-backend-gelistirme
```

### 2. Bağımlılıkları kurun

```bash
npm install
```

### 3. Sunucuyu çalıştırın

```bash
npm start
```

Geliştirme sırasında dosya değiştikçe otomatik yeniden başlatmak için:

```bash
npm run dev
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır.
Farklı bir port için: `PORT=4000 npm start`

## Klasör Yapısı

```
software-persona-backend-gelistirme/
├── src/
│   ├── server.js                 # Sunucuyu başlatır
│   ├── app.js                    # Express uygulaması, middleware ve route bağlantıları
│   ├── routes/
│   │   ├── taskRoutes.js         # /tasks endpoint'leri
│   │   └── reportRoutes.js       # /reports endpoint'leri
│   ├── controllers/
│   │   ├── taskController.js     # CRUD, arama, filtreleme mantığı
│   │   └── reportController.js   # Raporlama mantığı
│   ├── middleware/
│   │   ├── logger.js             # İstek loglama (zorunlu middleware)
│   │   ├── validateTask.js       # Veri doğrulama (isteğe bağlı)
│   │   └── errorHandler.js       # 404 ve hata yönetimi
│   ├── utils/
│   │   ├── fileStore.js          # JSON dosyasına okuma/yazma
│   │   └── constants.js          # status ve priority değerleri
│   └── data/
│       └── tasks.json            # Görev verileri
├── docs/
│   ├── PROJE_TANITIM.md          # Proje tanıtım dokümanı
│   ├── API.md                    # Endpoint dokümantasyonu
│   ├── TEST_SENARYOLARI.md       # Yazılı test senaryoları
│   ├── KULLANIM_KILAVUZU.md      # API kullanım kılavuzu
│   ├── TaskFlow.postman_collection.json
│   └── screenshots/              # Postman test ekran görüntüleri
├── logs/requests.log             # Logger çıktısı (otomatik oluşur)
└── package.json
```

## Endpoint Özeti

### Zorunlu CRUD

| Method | Endpoint      | Açıklama            |
|--------|---------------|---------------------|
| POST   | `/tasks`      | Yeni görev ekler    |
| GET    | `/tasks`      | Tüm görevleri listeler |
| GET    | `/tasks/:id`  | Görev detayını getirir |
| PUT    | `/tasks/:id`  | Görevi günceller    |
| PATCH  | `/tasks/:id`  | Görevi kısmen günceller |
| DELETE | `/tasks/:id`  | Görevi siler        |

### İsteğe Bağlı (ekstra)

| Method | Endpoint                          | Açıklama |
|--------|-----------------------------------|----------|
| GET    | `/tasks?status=completed`         | Duruma göre filtreleme |
| GET    | `/tasks?priority=high`            | Önceliğe göre filtreleme |
| GET    | `/tasks/search?keyword=backend`   | Başlık/açıklamada arama |
| GET    | `/tasks/assignee/musa`            | Kişiye atanmış görevler |
| GET    | `/tasks?page=1&limit=10`          | Sayfalama |
| GET    | `/tasks?sort=createdAt&order=desc`| Sıralama |
| GET    | `/reports/completed`              | Tamamlanan görevler |
| GET    | `/reports/pending`                | Bekleyen görevler |
| GET    | `/reports/summary`                | Genel sistem özeti |

## Dokümanlar

- [Proje Tanıtım Dokümanı](docs/PROJE_TANITIM.md)
- [API Dokümantasyonu](docs/API.md): her endpoint için istek/yanıt örnekleri
- [Test Senaryoları](docs/TEST_SENARYOLARI.md): 21 test senaryosu ve sonuçları
- [Kullanım Kılavuzu](docs/KULLANIM_KILAVUZU.md): API'nin bir uygulamaya bağlanması

## Örnek İstek

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Login API geliştir","assignee":"musa","priority":"high"}'
```

## Logger

Her istek konsola ve `logs/requests.log` dosyasına şu formatta yazılır:

```
[2026-12-07T17:46:20.895Z] GET /tasks 200 - 2ms
```

## Postman ile Test

1. Postman'i açın → **Import** → `docs/TaskFlow.postman_collection.json` dosyasını seçin.
2. Sunucunun çalıştığından emin olun (`npm start`).
3. Koleksiyondaki istekleri sırayla çalıştırın.

## Test Ekran Görüntüleri

### Görev Ekleme — `POST /tasks` (201)
![Görev Ekleme](docs/screenshots/01-gorev-ekleme.png)

### Görev Listeleme — `GET /tasks` (200)
![Görev Listeleme](docs/screenshots/02-gorev-listeleme.png)

### Görev Detayı — `GET /tasks/:id` (200)
![Görev Detayı](docs/screenshots/03-gorev-detay.png)

### Görev Güncelleme — `PUT /tasks/:id` (200)
![Görev Güncelleme](docs/screenshots/04-gorev-guncelleme.png)

### Görev Kısmi Güncelleme — `PATCH /tasks/:id` (200)
![Görev Güncelleme PATCH](docs/screenshots/04b-gorev-guncelleme-patch.png)

### Görev Silme — `DELETE /tasks/:id` (200)
![Görev Silme](docs/screenshots/05-gorev-silme.png)

### Silinen Görev — `GET /tasks/:id` (404)
![Silinen Görev 404](docs/screenshots/06-silinen-gorev-404.png)
