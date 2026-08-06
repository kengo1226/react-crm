import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRepository } from "../modules/auth/auth.repository";
import { useSetAuthState } from "../modules/auth/currentUser.state";

export function SignUp() {
  const navigate = useNavigate();
  const setAuthState = useSetAuthState();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    showPassword: false,
    showConfirm: false,
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: "name" | "email" | "password" | "confirm") =>
    (event: ChangeEvent<HTMLInputElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const isValid =
    values.name.trim().length > 0 &&
    values.password.length >= 8 &&
    values.password === values.confirm;
  const hasConfirmError =
    values.confirm.length > 0 && values.password !== values.confirm;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;

    setErrorMessage(null);
    setNotice(null);
    setIsSubmitting(true);

    try {
      const { user, session } = await authRepository.signUp(
        values.name.trim(),
        values.email,
        values.password,
      );

      if (user && session) {
        setAuthState({ status: "authenticated", user });
        navigate("/", { replace: true });
        return;
      }

      // Email confirmation is enabled: Supabase creates the user but has no session yet.
      setNotice(
        "確認メールを送信しました。メール内のリンクを開くとログインできます。",
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "会員登録に失敗しました。",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">会員登録</h1>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              名前
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={handleChange("name")}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              メールアドレス
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={handleChange("email")}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              パスワード（8文字以上）
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={values.showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                required
                value={values.password}
                onChange={handleChange("password")}
                className="block w-full rounded-md border border-gray-300 px-3 py-2 pr-20 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() =>
                  setValues((previous) => ({
                    ...previous,
                    showPassword: !previous.showPassword,
                  }))
                }
                className="absolute inset-y-0 right-0 px-3 text-sm text-gray-500 hover:text-gray-700"
              >
                {values.showPassword ? "隠す" : "表示"}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="confirm"
              className="block text-sm font-medium text-gray-700"
            >
              パスワード（確認）
            </label>
            <div className="relative mt-1">
              <input
                id="confirm"
                name="confirm"
                type={values.showConfirm ? "text" : "password"}
                autoComplete="new-password"
                required
                value={values.confirm}
                onChange={handleChange("confirm")}
                aria-describedby={hasConfirmError ? "confirm-error" : undefined}
                className={`block w-full rounded-md border px-3 py-2 pr-20 shadow-sm focus:outline-none ${hasConfirmError ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"}`}
              />
              <button
                type="button"
                onClick={() =>
                  setValues((previous) => ({
                    ...previous,
                    showConfirm: !previous.showConfirm,
                  }))
                }
                className="absolute inset-y-0 right-0 px-3 text-sm text-gray-500 hover:text-gray-700"
              >
                {values.showConfirm ? "隠す" : "表示"}
              </button>
            </div>
            {hasConfirmError && (
              <p id="confirm-error" className="mt-1 text-sm text-red-600">
                パスワードが一致しません。
              </p>
            )}
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm text-red-600">
              {errorMessage}
            </p>
          )}
          {notice && (
            <p role="status" className="text-sm text-green-700">
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            className="flex w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "登録中..." : "アカウントを作成"}
          </button>

          <p className="text-center text-sm text-gray-600">
            すでに登録済みですか？{" "}
            <Link
              to="/signin"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              ログイン
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
