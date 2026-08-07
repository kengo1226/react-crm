import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Customer } from "../types";

export const CustomerEdit = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const initialCustomer = (location.state?.customer as Customer) || undefined;

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  //   既存の項目に詳細項目を追加
  const [formData, setFormData] = useState<Customer>(() => ({
    id: initialCustomer?.id ?? id ?? "",
    companyName: initialCustomer?.companyName ?? "",
    name: initialCustomer?.name ?? "",
    status: initialCustomer?.status ?? "未対応",
    department: initialCustomer?.department ?? "",
    phone: initialCustomer?.phone ?? "",
    email: initialCustomer?.email ?? "",
    notes: initialCustomer?.notes ?? "",
  }));

  const [loading, setLoading] = useState(!initialCustomer);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    const fetchCustomer = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("customers")
        .select("*")
        .eq("id", id)
        .single();

      if (ignore) return;

      if (error || !data) {
        console.error(error, "データ取得失敗");
        setNotFound(true);
      } else {
        setFormData(data);
      }
      setLoading(false);
    };

    fetchCustomer();

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <div className="p-8">読み込み中...</div>;

  if (notFound) {
    return (
      <div className="p-8">
        <p>顧客データが見つかりません。</p>
        <button
          onClick={() => navigate("/customers")}
          className="text-blue-600 hover:underline"
        >
          一覧に戻る
        </button>
      </div>
    );
  }

  //   入力値が変わった時にStateを更新する
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //   保存ボタンのイベント
  const handleSave = async () => {
    if (!id) return;
    setSaving(true);
    setSaveError(null);

    const { error } = await supabase
      .from("customers")
      .update({
        companyName: formData.companyName,
        name: formData.name,
        status: formData.status,
        department: formData.department,
        phone: formData.phone,
        email: formData.email,
        notes: formData.notes,
      })
      .eq("id", id);

    setSaving(false);

    if (error) {
      console.error("保存に失敗しました:", error);
      setSaveError("保存に失敗しました。もう一度お試しください。");
      return;
    }

    navigate("/customers");
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* ヘッダー部分 */}
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {formData.companyName} の詳細編集
          </h1>
          <p className="text-sm text-gray-500 mt-1">顧客ID: {id}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/customers")}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 font-bold rounded-md transition"
          >
            キャンセル
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 font-bold rounded-md shadow-sm transition"
            disabled={saving}
          >
            {saving ? "保存中" : "保存する"}
          </button>
        </div>
      </header>

      {saveError && <p className="text-red-600 text-sm mb-4">{saveError}</p>}

      {/* フォーム部分 */}
      <div className="bg-white border border-gray-300 rounded-md shadow-sm p-6 space-y-6">
        {/* 基本情報セクション */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4">
            基本情報
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                会社名
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                対応状況
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="未対応">未対応</option>
                <option value="アプローチ中">アプローチ中</option>
                <option value="商談中">商談中</option>
                <option value="成約">成約</option>
              </select>
            </div>
          </div>
        </div>

        {/* 担当者情報セクション */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4 mt-8">
            担当者情報
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                担当者名
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                部署名
              </label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={handleChange}
                placeholder="例: 営業部"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                電話番号
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="03-1234-5678"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                メールアドレス
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@test.com"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* メモセクション */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 border-b pb-2 mb-4 mt-8">
            特記事項
          </h2>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">
              メモ・商談履歴
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="商談の内容や、次回のアクションなどを記入してください"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
