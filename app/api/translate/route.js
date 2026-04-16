// app/api/translate/route.js
import translate from 'google-translate-api-next';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { text } = await request.json();
    
    // 구글 번역 호출 (한글 -> 영어)
    const result = await translate(text, { to: 'en' });
    
    return NextResponse.json({ translated: result.text });
  } catch (error) {
    return NextResponse.json({ error: '번역 실패' }, { status: 500 });
  }
}