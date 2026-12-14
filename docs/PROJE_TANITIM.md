# TaskFlow - Proje Tanıtım Dokümanı

**Görev ve Proje Yönetim Sistemi API'si**
Node.js ile Backend Programlama - Bitirme Projesi

## 1. Projenin Amacı

TaskFlow, bir ekipteki görevleri takip etmek için yaptığım bir REST API. Eğitimde öğrendiğim
Node.js, Express, routing, middleware ve CRUD konularını bu projede kullandım.

## 2. Senaryo

Bir yazılım ekibinde hangi işin kimde olduğu, ne durumda olduğu ve önceliği takip ediliyor. Örneğin proje yöneticisi
"Login API geliştir" görevini oluşturur, `musa` adlı geliştiriciye atar ve önceliğini
`high` olarak belirler. Geliştirici çalışmaya başladığında görevin durumunu
`in-progress`, bitirdiğinde `completed` olarak günceller. Tamamlanan ve bekleyen
görevler rapor endpointlerinden görülebilir.

## 3. Sistem Özellikleri

**Zorunlu özellikler**

- Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme (CRUD)
- Görevlerin çalışanlara atanması (`assignee`)
- Görev durumu takibi (`pending`, `in-progress`, `completed`)
- Öncelik yönetimi (`low`, `medium`, `high`)
- Tüm istekleri kayıt altına alan Logger middleware (method, endpoint, zaman damgası)

**Ek (isteğe bağlı) özellikler**

- Duruma, önceliğe, kişiye ve projeye göre filtreleme
- Başlık ve açıklamada anahtar kelime ile arama
- Sayfalama ve sıralama
- Validation middleware (hatalı veride 400 Bad Request ve açıklayıcı mesaj)
- Raporlama: tamamlanan / bekleyen görevler ve genel sistem özeti
- Merkezi hata yönetimi (404 ve geçersiz JSON)

## 4. Veri Modeli

| Alan        | Tip     | Açıklama |
|-------------|---------|----------|
| id          | number  | Otomatik artan benzersiz kimlik |
| title       | string  | Görev başlığı (zorunlu, 3–100 karakter) |
| description | string  | Görev açıklaması (en fazla 500 karakter) |
| status      | string  | `pending` / `in-progress` / `completed` (varsayılan: pending) |
| priority    | string  | `low` / `medium` / `high` (varsayılan: medium) |
| assignee    | string  | Görevin atandığı çalışan (zorunlu) |
| project     | string  | Görevin ait olduğu proje |
| dueDate     | string  | Son teslim tarihi (YYYY-MM-DD) |
| createdAt   | string  | Oluşturulma zamanı (otomatik) |
| updatedAt   | string  | Son güncelleme zamanı (otomatik) |

Veriler `src/data/tasks.json` dosyasında JSON formatında saklanır.

## 5. Mimari

```
İstek → express.json() → Logger → Router (/tasks, /reports)
      → [Validation] → Controller → fileStore (tasks.json) → JSON Yanıt
```

- **routes/**: Hangi URL'nin hangi fonksiyona gideceğini belirler.
- **controllers/**: İş mantığı (CRUD, filtreleme, raporlama).
- **middleware/**: Logger, doğrulama ve hata yönetimi.
- **utils/**: Dosyaya okuma/yazma ve sabit değerler.

## 6. Endpoint Listesi

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| POST | /tasks | Görev ekleme |
| GET | /tasks | Görev listeleme (filtre, sıralama, sayfalama destekli) |
| GET | /tasks/:id | Görev detayı |
| PUT / PATCH | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |
| GET | /tasks/search?keyword= | Görev arama |
| GET | /tasks/assignee/:name | Kişiye göre listeleme |
| GET | /reports/completed | Tamamlanan görevler |
| GET | /reports/pending | Bekleyen görevler |
| GET | /reports/summary | Genel özet |

## 7. Test

CRUD endpointlerinin hepsini Postman ile test ettim. Postman koleksiyonu
`docs/TaskFlow.postman_collection.json` dosyasında, ekran görüntüleri
`docs/screenshots/` klasöründedir.
