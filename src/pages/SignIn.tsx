import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authRepository } from "../modules/auth/auth.repository";
import { useSetAuthState } from "../modules/auth/currentUser.state";

export function SignIn() {
  const navigate = useNavigate();
  const setAuthState = useSetAuthState();
  const [values, setValues] = useState({
    email: "",
    password: "",
    showPassword: false,
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: "email" | "password") => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const { user } = await authRepository.signIn(
        values.email,
        values.password,
      );

      setAuthState({ status: "authenticated", user });
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "ログインに失敗しました。",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-md">
        <div className="flex flex-col items-center">
          <h3 className="text-2xl font-bold text-gray-900 p-2">顧客管理CRM</h3>
          <h1 className="text-2xl font-bold text-gray-900">ログイン</h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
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
              autoFocus
              value={values.email}
              onChange={handleChange("email")}
              className="mt-1 block w-full border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              パスワード
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={values.showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={values.password}
                onChange={handleChange("password")}
                className="block w-full border border-gray-300 px-3 py-2 pr-20 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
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
                aria-label={
                  values.showPassword
                    ? "パスワードを隠す"
                    : "パスワードを表示する"
                }
              >
                {values.showPassword ? "隠す" : "表示"}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="text-sm text-red-600">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full justify-center bg-blue-700 px-4 py-2 text-md font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "ログイン中..." : "ログイン"}
          </button>

          <p className="text-center text-sm text-gray-600">
            アカウントをお持ちでないですか？{" "}
            <Link
              to="/signup"
              className="font-medium text-blue-600 hover:text-blue-700"
            >
              会員登録
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
