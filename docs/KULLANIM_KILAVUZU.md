# TaskFlow API — Kullanım Kılavuzu

Bu kılavuz, TaskFlow API'nin bir uygulamaya (web sitesi, mobil uygulama veya başka bir servis)
nasıl bağlanacağını adım adım anlatır.

## 1. Başlamadan Önce

- Sunucu çalışıyor olmalıdır: `npm start`
- Temel adres: `http://localhost:3000`
- Tüm istek ve cevaplar JSON formatındadır.
- Veri gönderilen isteklerde (POST, PUT, PATCH) şu başlık eklenmelidir:

```
Content-Type: application/json
```

## 2. Cevap Yapısı

Her cevapta `success` alanı bulunur. Uygulamanız önce bu alana bakmalıdır.

Başarılı cevap:
```json
{ "success": true, "data": { } }
```

Hatalı cevap:
```json
{ "success": false, "message": "Hata açıklaması" }
```

Doğrulama hatasında ayrıca `errors` listesi gelir:
```json
{ "success": false, "message": "Doğrulama hatası", "errors": ["title zorunludur ..."] }
```

## 3. Görev Alanları

| Alan | Zorunlu mu? | Alabileceği değerler |
|------|-------------|----------------------|
| title | Evet | 3–100 karakter metin |
| assignee | Evet | Çalışan adı |
| description | Hayır | En fazla 500 karakter |
| priority | Hayır | `low`, `medium`, `high` (varsayılan `medium`) |
| status | Hayır | `pending`, `in-progress`, `completed` (varsayılan `pending`) |
| project | Hayır | Proje adı |
| dueDate | Hayır | Tarih, örn. `2026-12-31` |

`id`, `createdAt` ve `updatedAt` sunucu tarafından otomatik verilir.

## 4. Adım Adım Örnek Akış

Bir görevin oluşturulup tamamlanmasına kadar olan süreç:

### Adım 1 — Görev oluştur
```
POST /tasks
```
```json
{
  "title": "Ödeme sayfasını tasarla",
  "assignee": "ayse",
  "priority": "high",
  "project": "TaskFlow",
  "dueDate": "2026-12-25"
}
```
Cevaptaki `data.id` değerini saklayın (örneğin `4`).

### Adım 2 — Çalışana atanan görevleri gör
```
GET /tasks/assignee/ayse
```

### Adım 3 — Çalışmaya başlandığında durumu güncelle
```
PATCH /tasks/4
```
```json
{ "status": "in-progress" }
```

### Adım 4 — Görev bitince tamamla
```
PATCH /tasks/4
```
```json
{ "status": "completed" }
```

### Adım 5 — Genel durumu raporla
```
GET /reports/summary
```

### Adım 6 — Gerekirse görevi sil
```
DELETE /tasks/4
```

## 5. Listeleme Seçenekleri

`GET /tasks` adresine aşağıdaki parametreler eklenebilir ve birlikte kullanılabilir:

| Amaç | Örnek |
|------|-------|
| Duruma göre | `/tasks?status=pending` |
| Önceliğe göre | `/tasks?priority=high` |
| Kişiye göre | `/tasks?assignee=musa` |
| Projeye göre | `/tasks?project=TaskFlow` |
| Sıralama | `/tasks?sort=dueDate&order=asc` |
| Sayfalama | `/tasks?page=2&limit=5` |
| Birlikte | `/tasks?status=pending&priority=high&sort=createdAt&order=desc` |

Arama için: `/tasks/search?keyword=login`

## 6. Uygulamadan Bağlanma Örnekleri

### JavaScript (fetch)

```javascript
const BASE_URL = 'http://localhost:3000';

async function gorevleriGetir() {
  const res = await fetch(`${BASE_URL}/tasks?status=pending`);
  const json = await res.json();
  return json.data;
}

async function gorevEkle(gorev) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(gorev),
  });
  const json = await res.json();

  if (!json.success) {
    console.log(json.errors || json.message);
    return null;
  }
  return json.data;
}

gorevEkle({ title: 'Yeni görev', assignee: 'musa' });
```

### curl

```bash
curl http://localhost:3000/tasks

curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Yeni görev","assignee":"musa"}'

curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

curl -X DELETE http://localhost:3000/tasks/1
```

## 7. Durum Kodları

| Kod | Anlamı | Ne yapmalı? |
|-----|--------|-------------|
| 200 | Başarılı | `data` alanını kullanın |
| 201 | Kayıt oluşturuldu | Yeni kaydın `id` değerini saklayın |
| 400 | Hatalı istek | `errors` / `message` alanını kullanıcıya gösterin |
| 404 | Bulunamadı | id'yi veya adresi kontrol edin |
| 500 | Sunucu hatası | Sunucu loglarını kontrol edin |

## 8. Sık Karşılaşılan Sorunlar

| Sorun | Çözüm |
|-------|-------|
| "Geçersiz JSON formatı" | Gönderilen gövdenin geçerli JSON olduğunu kontrol edin |
| Veri gönderildi ama "İstek gövdesi JSON nesnesi olmalıdır" hatası geliyor | `Content-Type: application/json` başlığını ekleyin |
| Bağlantı reddedildi | Sunucunun çalıştığını (`npm start`) ve portun 3000 olduğunu kontrol edin |
| 3000 portu dolu | Farklı port ile başlatın: `PORT=4000 npm start` |
