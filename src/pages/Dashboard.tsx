import { Link } from "react-router-dom";

const announcements = [
  {
    date: "2026.08.01",
    title: "顧客管理機能をリリースしました",
    body: "顧客ごとの基本情報と対応ステータスを管理できますダミーテキストです。",
    isNew: true,
  },
  {
    date: "2026.07.28",
    title: "対応予定の表示を追加予定です",
    body: "期限が近い対応をダッシュボードから確認できるようになります。",
    isNew: false,
  },
];

const summaryRows = [
  {
    label: "登録顧客数",
    value: "100",
    unit: "社",
    description: "登録済みの顧客（ダミーデータ）",
  },
  {
    label: "今月の新規顧客",
    value: "20",
    unit: "社",
    description: "今月追加した顧客（ダミーデータ）",
  },
  {
    label: "対応予定",
    value: "10",
    unit: "件",
    description: "期限が近い対応（ダミーデータ）",
  },
];

export const Dashboard = () => {
  return (
    <div className="mx-auto max-w-6xl text-gray-800">
      <header className="mb-5 flex flex-col gap-3 border-b border-gray-300 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-normal text-gray-900">ダッシュボード</h1>
          <p className="mt-1 text-sm text-gray-500">
            現在、ダッシュボードに表示しているデータはダミーです。今後DBから取得した実際のデータを表示する予定です。
            <br />
            現時点で使える機能は「顧客一覧」→「クイック登録」、「顧客一覧」の「削除」、「編集」までです。
          </p>
        </div>
        <Link
          to="/customers"
          className="inline-flex w-fit items-center border border-blue-700 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          顧客を追加
        </Link>
      </header>

      <div className="mb-5 grid gap-4 xl:grid-cols-3">
        {summaryRows.map((summary) => (
          <section
            key={summary.label}
            className="border border-gray-300 bg-white shadow-sm"
            aria-labelledby={`summary-${summary.label}`}
          >
            <h2
              id={`summary-${summary.label}`}
              className="border-b border-gray-300 bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700"
            >
              {summary.label}
            </h2>
            <div className="flex items-end justify-between px-4 py-4">
              <p className="text-sm text-gray-500">{summary.description}</p>
              <p className="text-xl font-semibold tabular-nums text-gray-900">
                {summary.value}
                <span className="ml-1 text-sm font-normal text-gray-600">
                  {summary.unit}
                </span>
              </p>
            </div>
          </section>
        ))}
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-3">
        <section
          className="border border-gray-300 bg-white shadow-sm lg:col-span-2"
          aria-labelledby="activity-heading"
        >
          <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 px-4 py-2">
            <h2
              id="activity-heading"
              className="text-sm font-semibold text-gray-700"
            >
              最近のアクティビティ
            </h2>
            <Link
              to="/customers"
              className="text-sm text-blue-700 underline hover:text-blue-900"
            >
              顧客一覧
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50 text-xs font-medium text-gray-500">
                <tr>
                  <th scope="col" className="px-4 py-2">
                    日時
                  </th>
                  <th scope="col" className="px-4 py-2">
                    内容
                  </th>
                  <th scope="col" className="px-4 py-2">
                    対象
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    まだアクティビティはありません。
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          className="border border-gray-300 bg-white shadow-sm"
          aria-labelledby="news-heading"
        >
          <div className="border-b border-gray-300 bg-gray-100 px-4 py-2">
            <h2
              id="news-heading"
              className="text-sm font-semibold text-gray-700"
            >
              お知らせ
            </h2>
          </div>
          <ul className="divide-y divide-gray-200">
            {announcements.map((announcement) => (
              <li key={announcement.date} className="px-4 py-3">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <time>{announcement.date}</time>
                  {announcement.isNew && (
                    <span className="border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-medium text-blue-700">
                      NEW
                    </span>
                  )}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-gray-800">
                  {announcement.title}
                </h3>
                <p className="mt-1 text-sm leading-5 text-gray-600">
                  {announcement.body}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
