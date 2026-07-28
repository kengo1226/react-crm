import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import "./App.css";

type Customer = {
  id: string;
  companyName: string;
  name: string;
  status: string;
};

const customerSchema = z.object({
  companyName: z
    .string()
    .nonempty({ message: "会社名を入力してください" })
    .max(100),
  name: z.string().nonempty({ message: "担当者名を入力してください" }).max(50),
  status: z.enum(["未対応", "アプローチ中", "商談中", "成約"]),
});

type FormData = z.infer<typeof customerSchema>;

function App() {
  const customerData: Customer[] = [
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

  const [customers, setCustomers] = useState<Customer[]>(customerData);
  const [modalOpen, setModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      companyName: "",
      name: "",
      status: "未対応",
    },
  });

  const onSubmit = (data: FormData) => {
    const newCustomer: Customer = {
      id: crypto.randomUUID(),
      companyName: data.companyName,
      name: data.name,
      status: data.status,
    };

    setCustomers([...customers, newCustomer]);
    reset();
  };

  const onClickOpen = () => {
    setModalOpen(!modalOpen);
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      {/* ヘッダー(あとでコンポーネント化する) */}
      <header className="mb-8 p-4 border-b border-gray-300">
        <h1 className="text-3xl font-extrabold text-gray-900">CRM</h1>
      </header>

      <button
        onClick={onClickOpen}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        クイック登録
      </button>
      <br />
      <br />

      {modalOpen && (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              会社名
            </label>
            <input
              type="text"
              placeholder="会社名"
              {...register("companyName")}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            {errors.companyName && (
              <p style={{ color: "red" }}>{errors.companyName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              担当者名
            </label>
            <input
              type="text"
              placeholder="担当者名"
              {...register("name")}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            {errors.name && (
              <p style={{ color: "red" }}>{errors.name.message}</p>
            )}
          </div>

          <label className="block text-sm font-medium text-gray-700 mb-1">
            対応状況
          </label>
          <select
            {...register("status")}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="未対応">未対応</option>
            <option value="アプローチ中">アプローチ中</option>
            <option value="商談中">商談中</option>
            <option value="成約">成約</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            登録
          </button>
        </form>
      )}

      <br />
      <br />
      <div className="customer-area">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customers.map((customer) => {
            return (
              <li
                key={customer.id}
                className="bg-white border border-gray-200 rounded-md shadow-sm p-5 transition-shadow relative overflow-hidden"
              >
                <h3 className="text-lg font-bold text-gray-800 leading-tight">
                  {customer.companyName}
                </h3>
                <p>{customer.name}</p>
                <p>{customer.status}</p>
              </li>
            );
          })}
          <li></li>
        </ul>
      </div>
    </div>
  );
}

export default App;
