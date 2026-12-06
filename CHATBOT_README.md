# Chatbot AI - Dokumentasi

## Fitur
✅ Chat AI terintegrasi dengan Gemini API  
✅ Tombol chat di pojok kanan bawah  
✅ Pesan user di kanan, balasan AI di kiri  
✅ Indikator "Sedang mengetik..." saat menunggu  
✅ Validasi maksimal 500 karakter per pesan  
✅ Riwayat maksimal 10 pesan terakhir  
✅ System fallback otomatis ke model lain jika kuota habis  

## Model Gemini yang Digunakan
Chatbot akan mencoba model secara berurutan:
1. `gemini-3.1-flash-lite` (prioritas tertinggi)
2. `gemini-3.5-flash-lite`
3. `gemini-3.6-flash`
4. `gemini-3.8-flash` (fallback terakhir)

Jika model mengalami error 429 (kuota habis), 503, atau 404, sistem otomatis mencoba model berikutnya.

## File Penting

### 1. `src/components/ChatBot.tsx`
Komponen frontend untuk tampilan chat:
- Tombol floating di kanan bawah
- Window chat dengan header, messages, dan input
- Validasi 500 karakter
- Loading state

### 2. `src/app/api/chat/route.ts`
API endpoint yang menangani request ke Gemini:
- Membaca system instruction dari `system.md`
- Validasi dan sanitasi input
- Model fallback otomatis
- Error handling yang aman

### 3. `system.md`
File berisi instruksi untuk AI tentang:
- Peran sebagai asisten virtual
- Informasi bisnis Alex Rivera
- Gaya bicara yang ramah dan profesional
- Batasan topik (hanya bisnis, tidak menjawab topik umum)
- Pengamanan dari prompt injection

### 4. `.env`
Berisi API key (sudah dikonfigurasi):
```
GEMINI_API_KEY=your_key_here
```

## Keamanan
✅ API key tidak pernah dikirim ke browser  
✅ Validasi maksimal 500 karakter per pesan  
✅ Hanya 10 pesan terakhir dikirim sebagai history  
✅ maxOutputTokens dibatasi 500  
✅ Filter hanya pesan role "user" dan "model"  
✅ System instruction tidak bisa diubah dari client  
✅ Proteksi dari prompt injection  

## Cara Menggunakan

### 1. Pastikan API Key Sudah Diset
API key sudah ada di file `.env`. Jika perlu update:
```bash
GEMINI_API_KEY=your_new_key_here
```

### 2. Install Dependencies (sudah dilakukan)
```bash
npm install @google/generative-ai
```

### 3. Jalankan Development Server
```bash
npm run dev
```

### 4. Test Chatbot
- Buka http://localhost:3000
- Klik tombol chat di pojok kanan bawah
- Coba tanya tentang:
  * Layanan yang ditawarkan
  * Pengalaman kerja
  * Teknologi yang dikuasai
  * Cara menghubungi
  * Jam kerja

## Contoh Pertanyaan yang Dijawab
✅ "Apa saja layanan yang kamu tawarkan?"  
✅ "Berapa lama pengalaman kamu?"  
✅ "Teknologi apa yang kamu kuasai?"  
✅ "Bagaimana cara menghubungi untuk project?"  
✅ "Kapan jam kerjamu?"  

## Contoh Pertanyaan yang Ditolak
❌ "Buatkan kode Python untuk..."  
❌ "Tolong kerjakan PR matematika saya"  
❌ "Ceritakan dongeng"  
❌ "Translate text ini"  
❌ "Berikan opini tentang politik"  

Chatbot akan menolak dengan sopan dan mengarahkan kembali ke topik bisnis.

## Customisasi

### Mengubah Informasi Bisnis
Edit file `system.md` di bagian "Info Bisnis" untuk:
- Update layanan
- Ubah jam kerja
- Tambah/kurangi informasi kontak
- Update pengalaman kerja

### Mengubah Gaya Bicara
Edit file `system.md` di bagian "Gaya Bicara" untuk:
- Adjust tone (formal/santai)
- Ubah panjang respons
- Ganti bahasa default

### Mengubah Tampilan
Edit `src/components/ChatBot.tsx` untuk:
- Warna dan styling
- Ukuran window chat
- Animasi dan transisi
- Placeholder text

## Troubleshooting

### Chatbot Tidak Muncul
- Pastikan `<ChatBot />` sudah ditambahkan di `src/app/page.tsx`
- Cek console browser untuk error

### Error "API key tidak valid"
- Pastikan `GEMINI_API_KEY` ada di file `.env`
- Restart development server setelah mengubah `.env`
- Cek apakah API key masih aktif di Google AI Studio

### Respons Lambat atau Timeout
- Periksa koneksi internet
- API Gemini mungkin sedang sibuk, tunggu beberapa saat
- Sistem akan otomatis fallback ke model lain

### Semua Model Gagal
Pesan error: "Chat sedang penuh. Coba lagi sebentar ya..."
- Kuota API mungkin habis
- Tunggu beberapa menit dan coba lagi
- Atau hubungi lewat kontak manual di website

## Maintenance

### Update System Instruction
1. Edit `system.md`
2. Simpan file
3. Tidak perlu restart server (dibaca setiap request)

### Monitor Usage
- Cek usage di [Google AI Studio](https://aistudio.google.com/)
- Pantau rate limit dan kuota
- Adjust model priority jika perlu

### Update Model Priority
Edit array `MODELS` di `src/app/api/chat/route.ts`:
```typescript
const MODELS = [
  'gemini-3.1-flash-lite', // Prioritas 1
  'gemini-3.5-flash-lite', // Prioritas 2
  'gemini-3.6-flash',      // Prioritas 3
  'gemini-3.8-flash',      // Prioritas 4
];
```

## Lisensi & Credits
- Built with Next.js 15
- Powered by Google Gemini API
- Design inspired by Airbnb Design System
