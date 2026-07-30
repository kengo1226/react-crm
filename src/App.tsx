import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import { Customers } from "./pages/Customers";
import { Dashboard } from "./pages/Dashboard";
import { CustomerEdit } from "./pages/CustomerEdit";

const DashboardLayout = () => {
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
      </div>

      {/* メインコンテンツ（右側） */}
      <main className="w-[calc(100%-256px)] ml-64 min-h-screen p-8">
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/customers/:id/edit" element={<CustomerEdit />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
