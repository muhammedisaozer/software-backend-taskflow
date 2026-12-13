# Postman Test Ekran Görüntüleri

Bu klasöre Postman testlerinin ekran görüntülerini aşağıdaki isimlerle ekleyin:

| Dosya | Test |
|-------|------|
| `01-gorev-ekleme.png`     | POST /tasks → 201 Created |
| `02-gorev-listeleme.png`  | GET /tasks → 200 OK |
| `03-gorev-detay.png`      | GET /tasks/1 → 200 OK |
| `04-gorev-guncelleme.png` | PUT /tasks/1 → 200 OK |
| `05-gorev-silme.png`      | DELETE /tasks/1 → 200 OK |
| `06-hatali-veri.png`      | POST /tasks (eksik veri) → 400 Bad Request *(ekstra)* |
| `07-rapor-ozet.png`       | GET /reports/summary → 200 OK *(ekstra)* |

Her ekran görüntüsünde istek adresi, method, gövde (body) ve yanıt ile durum kodu görünmelidir.
