import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  Navigate,
} from "react-router-dom";
import { supabase } from "./lib/supabase";
import { useCurrentUserStore } from "./modules/auth/currentUser.state";
import { Customers } from "./pages/Customers";
import { Dashboard } from "./pages/Dashboard";
import { CustomerEdit } from "./pages/CustomerEdit";
import { SignUp } from "./pages/SignUp";
import { SignIn } from "./pages/SignIn";
import { authRepository } from "./modules/auth/auth.repository";
import { useNavigate } from "react-router-dom";

// ==========================================
// 1. ログインしていない人を弾く門番（ダッシュボード用）
// ==========================================
const AuthGuard = () => {
  const currentUserStore = useCurrentUserStore();

  // ユーザー情報がなければサインイン画面へ強制リダイレクト
  if (!currentUserStore.currentUser) {
    return <Navigate to="/signin" replace />;
  }

  // ログインしていれば、子ルート（Outlet）を表示
  return <Outlet />;
};

// ==========================================
// 2. ログイン済みの人を弾く門番（サインイン・サインアップ画面用）
// ==========================================
const PublicGuard = () => {
  const currentUserStore = useCurrentUserStore();

  // すでにログインしているなら、ダッシュボードへ強制リダイレクト
  if (currentUserStore.currentUser) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

// ==========================================
// 3. ダッシュボードのレイアウト（サイドバー付き）
// ==========================================
const DashboardLayout = () => {
  const currentUserStore = useCurrentUserStore();
  const navigate = useNavigate();

  const handleLogOut = async () => {
    try {
      await authRepository.logOut();
      currentUserStore.set(null);
    } catch (error) {
      console.error("ログアウトエラー", error);
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans min-h-screen">
      {/* サイドバー */}
      <div className="fixed left-0 top-0 w-64 h-full bg-gray-900 p-4">
        <div className="mb-8 p-2">
          <span className="text-lg font-extrabold text-gray-200">CRM Logo</span>
        </div>
        <nav className="flex flex-col gap-2">
          <Link
            to="/"
            className="text-gray-300 hover:bg-gray-800 hover:text-white px-4 py-2 rounded-md transition"
          >
            ダッシュボード
          </Link>
          <Link
            to="/customers"
            className="text-gray-300 hover:bg-gray-800 hover:text-white px-4 py-2 rounded-md transition"
          >
            顧客管理
          </Link>
        </nav>
        {/* ▼ サイドバーの下部にログアウトボタンを追加 ▼ */}
        <div className="mt-auto border-t border-gray-800 pt-4">
          {/* 現在のユーザー名を表示するのも実務でよくやります */}
          <div className="px-4 py-2 mb-2 text-sm text-gray-400 truncate">
            {currentUserStore.currentUser?.name} さん
          </div>
          <button
            onClick={handleLogOut}
            className="w-full text-left text-red-400 hover:bg-gray-800 hover:text-red-300 px-4 py-2 rounded-md transition"
          >
            ログアウト
          </button>
        </div>
      </div>

      {/* メインコンテンツ（右側） */}
      <main className="w-[calc(100%-256px)] ml-64 min-h-screen p-8">
        <Outlet />
      </main>
    </div>
  );
};

// ==========================================
// 4. メインのルーティング設定とセッション管理
// ==========================================
function App() {
  const currentUserStore = useCurrentUserStore();
  // セッション確認中かどうかを判定するState（初期値はtrue）
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    // 画面の初回読み込み時に実行される関数
    const checkSession = async () => {
      // Supabaseから現在のセッション（ログイン情報）を取得
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        // セッションがあれば、ユーザー情報をグローバルステートに復元
        currentUserStore.set(session.user);
      }

      // 確認が終わったので、ローディングを解除して画面を描画させる
      setIsInitializing(false);
    };

    checkSession();

    // 別タブでのログイン・ログアウト時なども自動検知して同期する監視イベント
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        currentUserStore.set(session.user);
      } else {
        // ログアウトされた時（Storeにリセット関数があればそれを呼ぶなどの処理）
        // currentUserStore.set(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 初回のみ実行

  // 確認が終わるまではローディング画面を出して、勝手にリダイレクトされるのを防ぐ
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-bold">認証情報を確認中...</p>
      </div>
    );
  }

  // 確認が終わったら、門番付きルーターを描画する
  return (
    <BrowserRouter>
      <Routes>
        {/* ▼ 未ログインのユーザーだけが見れるエリア ▼ */}
        <Route element={<PublicGuard />}>
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
        </Route>

        {/* ▼ ログイン済みのユーザーだけが見れるエリア ▼ */}
        <Route element={<AuthGuard />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/:id/edit" element={<CustomerEdit />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
