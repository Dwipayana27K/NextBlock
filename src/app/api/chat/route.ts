import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Model fallback sesuai urutan PRD
const MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-3.5-flash-lite',
  'gemini-3.6-flash',
  'gemini-3.8-flash',
];

interface Message {
  role: 'user' | 'model';
  text: string;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    // Validasi input
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Pesan tidak valid' },
        { status: 400 }
      );
    }

    // Filter hanya pesan user dan model, buang yang lain
    const validMessages = messages
      .filter((msg: Message) => msg.role === 'user' || msg.role === 'model')
      .slice(-10); // Maksimal 10 pesan terakhir

    // Validasi panjang pesan terakhir (dari user)
    const lastMessage = validMessages[validMessages.length - 1];
    if (lastMessage.text.length > 500) {
      return NextResponse.json(
        { error: 'Pesan terlalu panjang. Maksimal 500 karakter.' },
        { status: 400 }
      );
    }

    // Baca API key dari .env
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY tidak ditemukan di .env');
      return NextResponse.json(
        { error: 'Konfigurasi server bermasalah' },
        { status: 500 }
      );
    }

    // Baca system instruction dari system.md
    const systemPath = path.join(process.cwd(), 'system.md');
    let systemInstruction = '';
    try {
      systemInstruction = fs.readFileSync(systemPath, 'utf-8');
    } catch (error) {
      console.error('Gagal membaca system.md:', error);
      return NextResponse.json(
        { error: 'Konfigurasi sistem bermasalah' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Coba setiap model sesuai urutan
    for (const modelName of MODELS) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction,
          generationConfig: {
            maxOutputTokens: 500,
          },
        });

        // Convert messages ke format Gemini
        const history = validMessages.slice(0, -1).map((msg: Message) => ({
          role: msg.role,
          parts: [{ text: msg.text }],
        }));

        const chat = model.startChat({ history });

        const result = await chat.sendMessage(lastMessage.text);
        const reply = result.response.text();

        return NextResponse.json({ reply });
      } catch (error: unknown) {
        const err = error as { status?: number; message?: string };
        
        // Jika error 429, 503, atau 404, coba model berikutnya
        if (err.status === 429 || err.status === 503 || err.status === 404) {
          console.log(`Model ${modelName} gagal (${err.status}), coba model berikutnya...`);
          continue;
        }

        // Error lain, lempar ke catch luar
        throw error;
      }
    }

    // Semua model gagal
    return NextResponse.json(
      {
        reply:
          'Chat sedang penuh. Coba lagi sebentar ya, atau hubungi kami lewat kontak di halaman ini.',
      },
      { status: 503 }
    );
  } catch (error) {
    console.error('Error di API chat:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}
