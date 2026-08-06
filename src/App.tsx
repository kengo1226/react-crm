import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import {
  useAuthState,
  useSetAuthState,
} from "./modules/auth/currentUser.state";
import { authRepository } from "./modules/auth/auth.repository";
import { Customers } from "./pages/Customers";
import { Dashboard } from "./pages/Dashboard";
import { CustomerEdit } from "./pages/CustomerEdit";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";

function LoadingScreen() {
  return (
    <div className="min-h-screen grid place-items-center bg-gray-50">
      <p className="text-gray-500">認証情報を確認中...</p>
    </div>
  );
}

// This is the single global subscription. It handles initial load, token refresh,
// expiry, sign-out in another tab, and the redirect after email confirmation.
function AuthObserver({ children }: { children: React.ReactNode }) {
  const setAuthState = useSetAuthState();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthState(
        session?.user
          ? { status: "authenticated", user: session.user }
          : { status: "unauthenticated", user: null },
      );
    });

    return () => subscription.unsubscribe();
  }, [setAuthState]);

  return children;
}

function AuthGuard() {
  const auth = useAuthState();
  if (auth.status === "loading") return <LoadingScreen />;
  return auth.user ? <Outlet /> : <Navigate to="/signin" replace />;
}

function PublicGuard() {
  const auth = useAuthState();
  if (auth.status === "loading") return <LoadingScreen />;
  return auth.user ? <Navigate to="/" replace /> : <Outlet />;
}

function displayName(user: User) {
  const name = user.user_metadata.name;
  return typeof name === "string" && name.trim()
    ? name
    : (user.email ?? "ユーザー");
}

function DashboardLayout() {
  const auth = useAuthState();

  const handleLogOut = async () => {
    try {
      await authRepository.logOut();
      // AuthObserver receives SIGNED_OUT and redirects through AuthGuard.
    } catch (error) {
      console.error("ログアウトに失敗しました", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <aside className="fixed left-0 top-0 flex h-full w-64 flex-col bg-gray-900 p-4">
        <div className="mb-8 p-2 text-lg font-extrabold text-gray-200">CRM</div>
        <nav className="flex flex-col gap-2">
          <Link
            to="/"
            className="rounded-md px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            ダッシュボード
          </Link>
          <Link
            to="/customers"
            className="rounded-md px-4 py-2 text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            顧客管理
          </Link>
        </nav>
        <div className="mt-auto border-t border-gray-800 pt-4">
          <p className="mb-2 truncate px-4 py-2 text-sm text-gray-400">
            {auth.user ? `${displayName(auth.user)} さん` : ""}
          </p>
          <button
            type="button"
            onClick={handleLogOut}
            className="w-full rounded-md px-4 py-2 text-left text-red-400 hover:bg-gray-800"
          >
            ログアウト
          </button>
        </div>
      </aside>
      <main className="ml-64 min-h-screen w-[calc(100%-256px)] p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthObserver>
        <Routes>
          <Route element={<PublicGuard />}>
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
          </Route>
          <Route element={<AuthGuard />}>
            <Route element={<DashboardLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/customers/:id/edit" element={<CustomerEdit />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthObserver>
    </BrowserRouter>
  );
}
