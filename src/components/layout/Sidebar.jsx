import {
  LayoutDashboard,
  Users,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  FileText,
  Settings,
  Database,
  LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menus = [
    {
      icon: Database,
      label: "Setup",
      path: "/setup",
    },
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: Users,
      label: "Data Murid",
      path: "/students",
    },
    {
      icon: Wallet,
      label: "Kas Mingguan",
      path: "/payments",
    },
    {
      icon: ArrowDownCircle,
      label: "Pemasukan",
      path: "/income",
    },
    {
      icon: ArrowUpCircle,
      label: "Pengeluaran",
      path: "/expense",
    },
    {
      icon: FileText,
      label: "Laporan",
      path: "/reports",
    },
    {
      icon: Settings,
      label: "Pengaturan",
      path: "/settings",
    },
  ];

  return (
    <aside className="w-64 bg-blue-700 text-white flex flex-col">
      <div className="text-2xl font-bold p-6 border-b border-blue-500">
        💙 Kas Kelas
      </div>

      <nav className="flex-1 mt-4">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.label}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 ${
                  isActive ? "bg-blue-900" : "hover:bg-blue-600"
                }`
              }
            >
              <Icon size={20} />
              <span>{menu.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <button className="flex items-center gap-3 p-6 hover:bg-red-600 transition">
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;