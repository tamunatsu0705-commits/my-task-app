export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 p-8">
      <h1 className="text-3xl font-bold mb-4">今日のタスク</h1>

      {/* 進捗率 */}
      <p className="text-lg text-gray-600 mb-6">進捗率：75%</p>

      {/* タスクカード */}
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between bg-white p-4 rounded shadow">
          <div>
            <input type="checkbox" className="mr-2" />
            <span className="font-medium">デザイン修正</span>
          </div>
          <button className="text-red-500">×</button>
        </div>

        <div className="flex items-center justify-between bg-white p-4 rounded shadow opacity-50">
          <div>
            <input type="checkbox" checked className="mr-2" />
            <span className="font-medium line-through">Supabase接続確認</span>
          </div>
          <button className="text-red-500">×</button>
        </div>
      </div>

      {/* タスク追加ボタン */}
      <button className="fixed bottom-8 right-8 bg-blue-500 text-white rounded-full w-12 h-12 text-2xl">
        ＋
      </button>
    </main>
  );
}
