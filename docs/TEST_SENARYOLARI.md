# TaskFlow API — Test Senaryoları

Testler Postman ile `http://localhost:3000` üzerinde yapılmıştır.
Postman koleksiyonu: `docs/TaskFlow.postman_collection.json`
Ekran görüntüleri: `docs/screenshots/`

Başlangıç verisi: `src/data/tasks.json` içindeki 3 örnek görev.

## 1. CRUD Testleri

| No | Senaryo | İstek | Gönderilen Veri | Beklenen Sonuç | Gerçekleşen | Kanıt |
|----|---------|-------|-----------------|----------------|-------------|-------|
| T1 | Yeni görev ekleme | `POST /tasks` | `{"title":"Backend testlerini yaz","assignee":"musa","priority":"high", ...}` | 201 Created, yeni görev id ile döner, status `pending` | ✅ Başarılı | 01-gorev-ekleme.png |
| T2 | Tüm görevleri listeleme | `GET /tasks` | — | 200 OK, `count` ve görev listesi döner | ✅ Başarılı | 02-gorev-listeleme.png |
| T3 | Görev detayı | `GET /tasks/:id` | — | 200 OK, ilgili görev döner | ✅ Başarılı | 03-gorev-detay.png |
| T4 | Görev güncelleme (PUT) | `PUT /tasks/:id` | `{"status":"in-progress","priority":"medium"}` | 200 OK, alanlar değişir, `updatedAt` yenilenir | ✅ Başarılı | 04-gorev-guncelleme.png |
| T5 | Görev güncelleme (PATCH) | `PATCH /tasks/:id` | `{"status":"completed"}` | 200 OK, sadece status değişir | ✅ Başarılı | 04b-gorev-guncelleme-patch.png |
| T6 | Görev silme | `DELETE /tasks/:id` | — | 200 OK, "Görev silindi" ve silinen görev döner | ✅ Başarılı | 05-gorev-silme.png |
| T7 | Silinen görevi getirme | `GET /tasks/:id` | — | 404 Not Found, "görev bulunamadı" mesajı | ✅ Başarılı | 06-silinen-gorev-404.png |

## 2. Hata Durumları

| No | Senaryo | İstek | Gönderilen Veri | Beklenen Sonuç | Gerçekleşen |
|----|---------|-------|-----------------|----------------|-------------|
| T8 | Olmayan görev | `GET /tasks/99` | — | 404, "99 numaralı görev bulunamadı" | ✅ Başarılı |
| T9 | Eksik / hatalı veri | `POST /tasks` | `{"title":"x","priority":"urgent"}` | 400, `errors` listesinde title, priority ve assignee hataları | ✅ Başarılı |
| T10 | Bozuk JSON | `POST /tasks` | `{bad` | 400, "Geçersiz JSON formatı" | ✅ Başarılı |
| T11 | Boş güncelleme | `PUT /tasks/1` | (gövde yok) | 400, "İstek gövdesi JSON nesnesi olmalıdır" | ✅ Başarılı |
| T12 | Olmayan endpoint | `GET /foo` | — | 404, "Endpoint bulunamadı" | ✅ Başarılı |

## 3. Filtreleme, Arama, Sayfalama

| No | Senaryo | İstek | Beklenen Sonuç | Gerçekleşen |
|----|---------|-------|----------------|-------------|
| T13 | Duruma göre filtre | `GET /tasks?status=completed` | Sadece `completed` görevler | ✅ Başarılı |
| T14 | Önceliğe göre filtre | `GET /tasks?priority=high` | Sadece `high` görevler | ✅ Başarılı |
| T15 | Arama | `GET /tasks/search?keyword=backend` | Başlık veya açıklamasında "backend" geçen görevler | ✅ Başarılı |
| T16 | Kişiye göre listeleme | `GET /tasks/assignee/musa` | Sadece musa'ya atanmış görevler | ✅ Başarılı |
| T17 | Sayfalama + sıralama | `GET /tasks?page=1&limit=2&sort=priority&order=desc` | 2 kayıt, `total`, `page`, `totalPages` alanları, yüksek öncelik önce | ✅ Başarılı |

## 4. Raporlar

| No | Senaryo | İstek | Beklenen Sonuç | Gerçekleşen |
|----|---------|-------|----------------|-------------|
| T18 | Tamamlanan görevler | `GET /reports/completed` | `completedCount` ve görev listesi | ✅ Başarılı |
| T19 | Bekleyen görevler | `GET /reports/pending` | `pendingCount` (pending + in-progress) | ✅ Başarılı |
| T20 | Genel özet | `GET /reports/summary` | Toplam, duruma/önceliğe/kişiye göre sayılar, geciken görev sayısı, tamamlanma oranı | ✅ Başarılı |

## 5. Logger Kontrolü

| No | Senaryo | Beklenen Sonuç | Gerçekleşen |
|----|---------|----------------|-------------|
| T21 | Herhangi bir istek atılır | Konsolda ve `logs/requests.log` dosyasında `[zaman] METHOD /adres DURUM - süre` satırı oluşur | ✅ Başarılı |

Örnek log çıktısı:
```
[2026-12-07T17:46:20.895Z] GET /reports/summary 200 - 0ms
[2026-12-07T17:46:20.903Z] GET /foo 404 - 0ms
[2026-12-07T17:46:20.912Z] PUT /tasks/1 400 - 0ms
```

## Sonuç

21 senaryonun tamamı beklenen sonucu vermiştir.
