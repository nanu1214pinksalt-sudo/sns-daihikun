"use client";

import { useState } from "react";

const BUSINESS_TYPES = [
  "飲食店・カフェ",
  "美容院・ネイルサロン",
  "アパレル・ファッション",
  "雑貨・インテリア",
  "整体・マッサージ",
  "フィットネス・ヨガ",
  "学習塾・スクール",
  "写真スタジオ",
  "ペットショップ",
  "その他",
];

export default function GeneratePage() {
  const [storeName, setStoreName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [patterns, setPatterns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!storeName || !businessType || !topic) {
      setError("すべての項目を入力してください");
      return;
    }
    setError("");
    setLoading(true);
    setPatterns([]);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeName, businessType, topic, platform }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setPatterns(data.patterns);
    } catch {
      setError("生成に失敗しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="text-xl font-bold text-purple-700">✍️ SNS代筆くん</span>
          <a href="/" className="text-sm text-gray-500 hover:text-gray-700">
            トップに戻る
          </a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">投稿文を生成する</h1>
          <p className="text-gray-500 text-sm mb-8">
            3項目を入力するだけで、AIがSNS投稿文を3パターン作成します
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                店名・屋号
              </label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="例：カフェ シキ"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                業種
              </label>
              <select
                value={businessType}
                onChange={(e) => setBusinessType(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white"
              >
                <option value="">選択してください</option>
                {BUSINESS_TYPES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                今日のテーマ
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="例：新メニューのパンケーキを紹介したい"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                投稿先SNS
              </label>
              <div className="flex gap-3">
                {[
                  { value: "instagram", label: "📷 Instagram" },
                  { value: "x", label: "🐦 X（Twitter）" },
                ].map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPlatform(p.value)}
                    className={`flex-1 py-3 rounded-xl border text-sm font-semibold transition ${
                      platform === p.value
                        ? "bg-purple-600 text-white border-purple-600"
                        : "bg-white text-gray-600 border-gray-200 hover:border-purple-300"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white font-bold py-4 rounded-xl transition text-lg"
            >
              {loading ? "✨ AIが考え中..." : "✨ 投稿文を生成する"}
            </button>
          </div>
        </div>

        {patterns.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-700">生成された投稿文</h2>
            {patterns.map((pattern, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
              >
                <pre className="whitespace-pre-wrap text-gray-800 text-sm leading-relaxed font-sans">
                  {pattern}
                </pre>
                <button
                  onClick={() => handleCopy(pattern, i)}
                  className="mt-4 text-sm px-4 py-2 rounded-lg border border-purple-200 text-purple-600 hover:bg-purple-50 transition"
                >
                  {copied === i ? "✅ コピーしました" : "📋 コピーする"}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
