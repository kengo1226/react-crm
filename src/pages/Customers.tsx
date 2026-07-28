import { useState } from "react";
import { InputModal, type FormData } from "../components/InputModal";

type Customer = {
  id: string;
  companyName: string;
  name: string;
  status: string;
};

const initialCustomerData: Customer[] = [
  {
    id: "1",
    companyName: "株式会社テクノソリューションズ",
    name: "山田太郎",
    status: "未対応",
  },
  {
    id: "2",
    companyName: "グローバル商事株式会社",
    name: "吉田次郎",
    status: "アプローチ中",
  },
  {
    id: "3",
    companyName: "株式会社デザインシステム",
    name: "鈴木花子",
    status: "商談中",
  },
  {
    id: "4",
    companyName: "株式会社テック",
    name: "ジョン・スミス",
    status: "成約",
  },
];

export const Customers = () => {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomerData);
  const [modalOpen, setModalOpen] = useState(false);

  //クリック登録の関数
  const handleAddCustomer = (data: FormData) => {
    const newCustomer: Customer = {
      id: crypto.randomUUID(),
      companyName: data.companyName,
      name: data.name,
      status: data.status,
    };
    setCustomers([...customers, newCustomer]);
  };

  // statusでクラス名を変更する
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
    <div>
      <header className="mb-8 p-4 border-b border-gray-300 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">CRM</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-sm transition"
        >
          ＋ クイック登録
        </button>
      </header>

      {modalOpen && (
        <InputModal
          onClose={() => setModalOpen(false)}
          onAdd={handleAddCustomer}
        />
      )}

      <div className="customer-area mt-4 max-w-5xl mx-auto">
        {/* リスト全体を囲むフレーム */}
        <div className="bg-white border border-gray-300 rounded-md shadow-sm overflow-hidden">
          <ul className="w-full">
            {/* ヘッダー行 */}
            <li className="grid grid-cols-12 gap-4 px-6 py-3 bg-gray-100 border-b border-gray-300 text-sm font-bold text-gray-700 items-center">
              <div className="col-span-5">会社名</div>
              <div className="col-span-4">担当者名</div>
              <div className="col-span-3">対応状況</div>
            </li>

            {/* データ行 */}
            {customers.map((customer) => {
              return (
                <li
                  key={customer.id}
                  className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-200 last:border-none hover:bg-gray-50 transition-colors items-center"
                >
                  <div className="col-span-5">
                    <h3 className="text-sm font-bold text-gray-900 truncate">
                      {customer.companyName}
                    </h3>
                  </div>
                  <div className="col-span-4">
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
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
