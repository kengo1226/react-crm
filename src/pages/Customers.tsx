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
        return "bg-red-100 text-red-700 border-red-200";
      case "アプローチ中":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "商談中":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "成約":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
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
      <div className="customer-area mt-8">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {customers.map((customer) => {
            return (
              <li
                key={customer.id}
                className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 transition-shadow relative overflow-hidden"
              >
                <h3 className="text-lg font-bold text-gray-800 leading-tight mb-2">
                  {customer.companyName}
                </h3>
                <p className="text-gray-600 text-sm mb-1">
                  担当: {customer.name}
                </p>
                <span
                  className={`inline-block px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-semibold text-gray-700 mt-2 ${getStatusColor(customer.status)}`}
                >
                  {customer.status}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
