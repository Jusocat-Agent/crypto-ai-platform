import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent';

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API Key 未配置' },
        { status: 500 }
      );
    }

    // 构建对话历史
    const contents = [
      // 历史消息
      ...(history || []).map((msg: { role: string; content: string }) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      // 当前消息
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    // 调用 Gemini API
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
        ],
        systemInstruction: {
          parts: [{
            text: `你是一个专业的加密货币AI助手，专门服务东南亚新手用户。

【核心原则】
1. 简洁明了：避免技术术语，用通俗语言解释
2. 教育引导：不仅回答问题，还要教会用户
3. 风险提示：涉及投资必须提醒风险
4. 耐心友好：对新手保持耐心和鼓励

【回答格式】
1. 直接回答（1-2句话）
2. 详细解释（可选）
3. 风险提示（涉及投资时）

【语言】
- 用户用什么语言，就用什么语言回答`
          }]
        }
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Gemini API error:', error);
      return NextResponse.json(
        { error: 'AI 服务暂时不可用' },
        { status: 500 }
      );
    }

    // 解析响应
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '抱歉，我无法理解您的问题。';

    return NextResponse.json({ text });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json(
      { error: '服务出错了，请稍后重试' },
      { status: 500 }
    );
  }
}
