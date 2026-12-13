# TaskFlow API Dokümantasyonu

Temel adres: `http://localhost:3000`
Tüm istek ve yanıtlar JSON formatındadır. POST/PUT/PATCH isteklerinde
`Content-Type: application/json` başlığı gönderilmelidir.

## Yanıt Formatı

Başarılı:
```json
{ "success": true, "data": { } }
```

Hatalı:
```json
{ "success": false, "message": "Hata açıklaması" }
```

## HTTP Durum Kodları

| Kod | Anlamı |
|-----|--------|
| 200 | Başarılı |
| 201 | Kayıt oluşturuldu |
| 400 | Geçersiz veya eksik veri |
| 404 | Kayıt veya endpoint bulunamadı |
| 500 | Sunucu hatası |

---

## 1. Görev Ekleme

`POST /tasks`

**Body**
```json
{
  "title": "Login API geliştir",
  "description": "Kullanıcı giriş endpoint'i yazılacak",
  "priority": "high",
  "assignee": "musa",
  "project": "TaskFlow",
  "dueDate": "2026-12-15"
}
```
Zorunlu alanlar: `title`, `assignee`.
Varsayılanlar: `status = pending`, `priority = medium`.

**Yanıt — 201 Created**
```json
{
  "success": true,
  "message": "Görev oluşturuldu",
  "data": {
    "id": 4,
    "title": "Login API geliştir",
    "description": "Kullanıcı giriş endpoint'i yazılacak",
    "status": "pending",
    "priority": "high",
    "assignee": "musa",
    "project": "TaskFlow",
    "dueDate": "2026-12-15",
    "createdAt": "2026-12-07T17:46:20.743Z",
    "updatedAt": "2026-12-07T17:46:20.743Z"
  }
}
```

**Yanıt — 400 Bad Request** (örn. `{"title":"x","priority":"urgent"}`)
```json
{
  "success": false,
  "message": "Doğrulama hatası",
  "errors": [
    "title 3 ile 100 karakter arasında olmalıdır",
    "priority şu değerlerden biri olmalıdır: low, medium, high",
    "assignee zorunludur ve boş olmayan bir metin olmalıdır"
  ]
}
```

## 2. Görev Listeleme

`GET /tasks`

**Yanıt — 200**
```json
{ "success": true, "count": 3, "data": [ { "id": 1, "title": "..." } ] }
```

İsteğe bağlı query parametreleri (birlikte kullanılabilir):

| Parametre | Örnek | Açıklama |
|-----------|-------|----------|
| status    | `?status=completed` | Duruma göre filtre |
| priority  | `?priority=high` | Önceliğe göre filtre |
| assignee  | `?assignee=musa` | Kişiye göre filtre |
| project   | `?project=TaskFlow` | Projeye göre filtre |
| sort      | `?sort=createdAt` | Sıralanacak alan (`priority` da desteklenir) |
| order     | `?order=desc` | `asc` (varsayılan) veya `desc` |
| page      | `?page=1` | Sayfa numarası |
| limit     | `?limit=10` | Sayfa başına kayıt |

Sayfalama kullanıldığında yanıt `total`, `page`, `totalPages` alanlarını da içerir.

## 3. Görev Detayı

`GET /tasks/:id`

**Yanıt — 200**
```json
{ "success": true, "data": { "id": 1, "title": "Login API geliştir", "...": "..." } }
```

**Yanıt — 404**
```json
{ "success": false, "message": "99 numaralı görev bulunamadı" }
```

## 4. Görev Güncelleme

`PUT /tasks/:id` veya `PATCH /tasks/:id`

Sadece gönderilen alanlar güncellenir. `id` ve `createdAt` değiştirilemez,
`updatedAt` otomatik yenilenir.

**Body**
```json
{ "status": "completed" }
```

**Yanıt — 200**
```json
{ "success": true, "message": "Görev güncellendi", "data": { "id": 4, "status": "completed", "...": "..." } }
```

## 5. Görev Silme

`DELETE /tasks/:id`

**Yanıt — 200**
```json
{ "success": true, "message": "Görev silindi", "data": { "id": 4, "...": "..." } }
```

---

## Ek Endpoint'ler

### Arama
`GET /tasks/search?keyword=backend` — başlık veya açıklamada arar (büyük/küçük harf duyarsız).
`keyword` yoksa 400 döner.

### Kişiye Göre Listeleme
`GET /tasks/assignee/musa`

### Raporlar

`GET /reports/completed`
```json
{ "success": true, "completedCount": 1, "data": [ ] }
```

`GET /reports/pending` — `pending` ve `in-progress` durumundaki görevler
```json
{ "success": true, "pendingCount": 2, "data": [ ] }
```

`GET /reports/summary`
```json
{
  "success": true,
  "data": {
    "totalTasks": 3,
    "byStatus": { "pending": 1, "in-progress": 1, "completed": 1 },
    "byPriority": { "low": 1, "medium": 1, "high": 1 },
    "byAssignee": { "musa": 1, "ayse": 1, "ali": 1 },
    "overdueTasks": 0,
    "completionRate": "%33"
  }
}
```
