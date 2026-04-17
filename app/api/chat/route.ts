import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt } = body;
    
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    console.log('Sending request to gemma4 backend:', prompt);

    // Removed the timeout signal to allow gemma4 as much time as it needs
    const response = await fetch('http://127.0.0.1:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        messages: [{ role: 'user', content: prompt }], 
        stream: false 
      }),
      // Removed: signal: AbortSignal.timeout(60000), 
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Backend Error (${response.status}):`, errorText);
      throw new Error(`Backend responded with status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Backend response received:', data);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Detailed Chat API Error:', {
      message: error.message,
      stack: error.stack,
      cause: error.cause
    });

    let errorMessage = 'Internal Server Error';
    if (error.name === 'TimeoutError') {
      errorMessage = '백엔드 응답 시간이 초과되었습니다.';
    } else if (error.code === 'ECONNREFUSED') {
      errorMessage = '백엔드 서버(3000번 포트)에 연결할 수 없습니다. 서버가 실행 중인지 확인해주세요.';
    } else {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
