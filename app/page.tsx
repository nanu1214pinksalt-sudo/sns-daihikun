import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* ナビ */}
      <header className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-2xl font-bold text-purple-700">✍️ SNS代筆くん</span>
        <Link
          href="/generate"
          className="bg-purple-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-purple-700 transition"
        >
          無料で試す
        </Link>
      </header>

      {/* ヒーロー */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-purple-600 font-semibold text-sm mb-4 tracking-widest uppercase">
          AI × SNS 投稿自動生成
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          SNS投稿、<br />もうネタ切れしない。
        </h1>
        <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
          店名・業種・テーマの3つを入力するだけで、AIがプロ品質のSNS投稿文を
          3パターン瞬時に生成。コピペしてそのまま使えます。
        </p>
        <Link
          href="/generate"
          className="inline-block bg-purple-600 text-white px-10 py-4 rounded-2xl text-lg font-bold hover:bg-purple-700 transition shadow-lg shadow-purple-200"
        >
          ✨ 無料で投稿文を作る
        </Link>
        <p className="text-gray-400 text-sm mt-4">
          クレジットカード不要 · 月5回まで永久無料
        </p>
      </section>

      {/* 使い方 */}
      <section className="bg-purple-50 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">
            3ステップで完成
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: "🏪", title: "店の情報を入力", desc: "店名・業種・今日のテーマを入力。30秒で完了" },
              { step: "02", icon: "🤖", title: "AIが瞬時に生成", desc: "ボタンを押すだけ。数秒でプロ品質の文章が3パターン完成" },
              { step: "03", icon: "📋", title: "コピーして投稿", desc: "気に入ったパターンをコピーしてSNSに貼るだけ" },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 text-center shadow-sm border border-purple-100">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-purple-400 font-bold text-sm mb-2">STEP {item.step}</div>
                <h3 className="font-bold text-gray-800 text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 料金 */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">
            シンプルな料金プラン
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "無料プラン", price: "¥0", period: "永久無料",
                features: ["月5回まで生成", "Instagram / X対応", "3パターン生成"],
                cta: "無料で始める", highlight: false,
              },
              {
                name: "ベーシック", price: "¥980", period: "/ 月",
                features: ["無制限生成", "Instagram / X対応", "3パターン生成", "ハッシュタグ最適化"],
                cta: "今すぐ申し込む", highlight: true,
              },
            ].map((plan) => (
              <div key={plan.name} className={`rounded-2xl p-8 border-2 ${plan.highlight ? "border-purple-500 bg-purple-600 text-white" : "border-gray-200 bg-white"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.highlight ? "text-purple-200" : "text-gray-400"}`}>{plan.name}</div>
                <div className={`text-4xl font-extrabold mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.highlight ? "text-purple-200" : "text-gray-400"}`}>{plan.period}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`text-sm flex items-center gap-2 ${plan.highlight ? "text-purple-100" : "text-gray-600"}`}>
                      <span>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/generate"
                  className={`block text-center py-3 rounded-xl font-bold text-sm transition ${plan.highlight ? "bg-white text-purple-600 hover:bg-purple-50" : "bg-purple-600 text-white hover:bg-purple-700"}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 text-center text-gray-400 text-sm">
        © 2026 SNS代筆くん
      </footer>
    </div>
  );
}
