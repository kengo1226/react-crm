import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const customerSchema = z.object({
  companyName: z
    .string()
    .min(1, { message: "会社名を入力してください" })
    .max(100),
  name: z.string().min(1, { message: "担当者名を入力してください" }).max(50),
  status: z.enum(["未対応", "アプローチ中", "商談中", "成約"]),
});

export type FormData = z.infer<typeof customerSchema>;

type InputModalProps = {
  onClose: () => void;
  onAdd: (data: FormData) => void;
};

export const InputModal = ({ onClose, onAdd }: InputModalProps) => {
  const {
    register,
    handleSubmit,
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
    onAdd(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <h2 className="text-xl font-bold mb-4 border-b pb-2">新規顧客の登録</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              会社名
            </label>
            <input
              type="text"
              placeholder="会社名"
              {...register("companyName")}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
            {errors.companyName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              担当者名
            </label>
            <input
              type="text"
              placeholder="担当者名"
              {...register("name")}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div className="mb-6">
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
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition"
            >
              キャンセル
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition"
            >
              登録
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
