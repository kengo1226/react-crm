import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { InputModal, type FormData } from "../components/InputModal";
import { supabase } from "../lib/supabase";
import { Pagination } from "../components/Pagination";

type Customer = {
  id: string;
  companyName: string;
  name: string;
  status: string;
};

export const Customers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(
    null,
  );

  // ページネーション用
  const PAGE_SIZE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0); // ← 足りなかったstate
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  // Supabaseからデータ取得（削除・登録後にも呼び直せるよう関数化）
  const fetchCustomers = useCallback(async () => {
    const from = (currentPage - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    const { data, error, count } = await supabase
      .from("customers")
      .select("*", { count: "exact" })
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) {
      console.error("データの取得に失敗しました:", error);
      return;
    }
    setCustomers(data || []);
    setTotalCount(count || 0);
  }, [currentPage]);

  useEffect(() => {
    let ignore = false;

    (async () => {
      if (!ignore) await fetchCustomers();
    })();

    return () => {
      ignore = true;
    };
  }, [fetchCustomers]);

  // navigate関数
  const navigate = useNavigate();

  // 登録関数
  const handleAddCustomer = async (data: FormData) => {
    const { error } = await supabase.from("customers").insert({
      companyName: data.companyName,
      name: data.name,
      status: data.status,
    });

    if (error) {
      console.error("登録に失敗しました:", error);
      return;
    }
    if (currentPage === 1) {
      await fetchCustomers();
    } else {
      setCurrentPage(1);
    }
  };

  // 削除機能
  const handleConfirmDelete = async () => {
    if (!customerToDelete) return;
    const { error } = await supabase
      .from("customers")
      .delete()
      .eq("id", customerToDelete.id);

    if (error) {
      console.error("削除に失敗しました:", error);
      return;
    }

    setCustomerToDelete(null);

    // 今のページが1件しかなく、かつ最終ページでなければ、前のページに戻る
    if (customers.length === 1 && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    } else {
      await fetchCustomers();
    }
  };

  // ステータスカラー設定
  const getStatusColor = (status: string) => {
    switch (status) {
      case "未対応":
        return "bg-red-50 text-red-700 border-red-200";
      case "アプローチ中":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "商談中":
        return "bg-yellow-50 text-yellow-800 border-yellow-300";
      case "成約":
        return "bg-green-50 text-green-700 border-green-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="mx-auto max-w-6xl text-gray-800">
      <header className="mb-8 p-4 border-b border-gray-300 flex justify-between items-center">
        <h1 className="text-2xl font-normal text-gray-900">顧客一覧</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex w-fit items-center border border-blue-700 bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          ＋ クイック登録
        </button>
      </header>

      {/* 登録モーダル */}
      {modalOpen && (
        <InputModal
          onClose={() => setModalOpen(false)}
          onAdd={handleAddCustomer}
        />
      )}

      {/* 削除確認モーダル */}
      {customerToDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              顧客データの削除
            </h2>
            <p className="text-gray-600 mb-6">
              本当に「
              <span className="font-bold text-gray-900">
                {customerToDelete.companyName}
              </span>
              」を削除しますか？
              <br />
              この操作は取り消せません。
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setCustomerToDelete(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 font-bold transition"
              >
                キャンセル
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-white bg-red-600 hover:bg-red-700 font-bold shadow-sm transition"
              >
                削除する
              </button>
            </div>
          </div>
        </div>
      )}

      {activeMenuId && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setActiveMenuId(null)}
        ></div>
      )}

      <div className="customer-area mt-4 mx-auto">
        <div className="bg-white border border-gray-300 shadow-sm overflow-visible">
          <ul className="w-full">
            {/* ヘッダー */}
            <li className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-100 border-b border-gray-300 text-sm font-bold text-gray-700 items-center">
              <div className="col-span-5">会社名</div>
              <div className="col-span-3">担当者名</div>
              <div className="col-span-3">対応状況</div>
              <div className="col-span-1 text-center">操作</div>
            </li>

            {/* データ行 */}
            {customers.map((customer) => {
              const isMenuOpen = activeMenuId === customer.id;

              return (
                <li
                  key={customer.id}
                  className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-200 last:border-none hover:bg-gray-50 transition-colors items-center relative"
                >
                  <div className="col-span-5">
                    <h3 className="text-sm font-bold text-gray-900 truncate">
                      <Link to={`/customers/${customer.id}/edit`}>
                        {customer.companyName}
                      </Link>
                    </h3>
                  </div>
                  <div className="col-span-3">
                    <p className="text-sm text-gray-600 truncate">
                      {customer.name}
                    </p>
                  </div>
                  <div className="col-span-3 flex justify-start">
                    <span
                      className={`inline-flex items-center justify-center px-2.5 py-1 border rounded-sm text-xs font-bold ${getStatusColor(
                        customer.status,
                      )}`}
                    >
                      {customer.status}
                    </span>
                  </div>

                  {/* 操作メニュー */}
                  <div className="col-span-1 flex justify-center relative z-20">
                    <button
                      onClick={() =>
                        setActiveMenuId(isMenuOpen ? null : customer.id)
                      }
                      className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition"
                      aria-label="メニューを開く"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>

                    {/* ポップアップメニュー */}
                    {isMenuOpen && (
                      <div className="absolute right-6 top-8 w-32 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-30">
                        <button
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => {
                            setActiveMenuId(null);
                            navigate(`/customers/${customer.id}/edit`, {
                              state: { customer },
                            });
                          }}
                        >
                          編集
                        </button>
                        <button
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                          onClick={() => {
                            setActiveMenuId(null);
                            setCustomerToDelete(customer);
                          }}
                        >
                          削除
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* ページネーション */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};
