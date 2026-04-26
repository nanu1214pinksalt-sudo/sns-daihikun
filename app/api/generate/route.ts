import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  const { storeName, businessType, topic, platform } = await req.json();

  if (!storeName || !businessType || !topic) {
    return NextResponse.json({ error: "入力が不足しています" }, { status: 400 });
  }

  const model = genAI.getGenerativeModel({ model: "gemini-3.1-flash-lite-preview" });

  const prompt = `
あなたはSNSマーケティングの専門家です。
以下の情報をもとに、${platform === "instagram" ? "Instagram" : "X（Twitter）"}用の投稿文を3パターン作成してください。

店名: ${storeName}
業種: ${businessType}
今日のテーマ: ${topic}

【厳守ルール】
- 前置き・解説・タイトルは一切書かない
- 3パターンの投稿文のみを出力する
- パターンの冒頭に「【パターン1 フレンドリー】」「【パターン2 プロ】」「【パターン3 カジュアル】」と書く
- 各パターンは必ず「---」だけの行で区切る
- ${platform === "instagram" ? "ハッシュタグを5〜8個含める" : "140文字以内・ハッシュタグを2〜3個含める"}
- 日本語・絵文字を使う

出力形式:
【パターン1 フレンドリー】
（投稿文）
---
【パターン2 プロ】
（投稿文）
---
【パターン3 カジュアル】
（投稿文）
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const patterns = text
    .split("---")
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .slice(0, 3);

  return NextResponse.json({ patterns });
}
