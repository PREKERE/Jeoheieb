# CASINO 777 — Paket Vercel + AutoGoPay QRIS

## Isi Paket
- `public/index.html` — Antarmuka slot CASINO 777, Saldo Anda, QRIS AutoGoPay, Penarikan (wajib ACC admin), dan panel admin tersembunyi.
- `api/autogopay/qris/generate.js` — Endpoint `POST /api/autogopay/qris/generate`.
- `api/autogopay/qris/status.js` — Endpoint `POST /api/autogopay/qris/status`.
- `api/autogopay/qris/cancel.js` — Endpoint `POST /api/autogopay/qris/cancel`.
- `api/autogopay/webhook.js` — Endpoint `POST /api/autogopay/webhook` dengan verifikasi HMAC-SHA256 `X-Signature`.

## Akses Admin Tersembunyi (Demo Lokal)
- Ketuk area kosong tepat di kiri tombol **Penarikan** (atau judul `CASINO 777`) sebanyak 5 kali cepat, tekan `Ctrl + Shift + A`, atau buka URL dengan `?admin=1`.
- Kredensial demo lokal: username `admin`, password `777admin`.
- Fitur panel admin: **ACC WD** (`ACC WD` / `Tolak & Refund`), **Free Spin & Saldo** (tambah Free Spin & ubah saldo), serta **Atur Depo & WD** (buka/tutup Depo & WD, harga per 1 spin deposit, dan batas min/max WD).

## Deploy ke Vercel
1. Upload isi folder ke repository GitHub lalu import ke Vercel.
2. Tambahkan Environment Variable `AUTOGOPAY_API_KEY` di **Settings -> Environment Variables**.
3. Set callback URL AutoGoPay ke `https://<domain-vercel-kamu>/api/autogopay/webhook`.
