import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import {
  LayoutDashboard, FileText, CreditCard, AlertCircle,
  Tractor, Bell, Menu, X, Leaf, ChevronDown,
  LogOut, User, Settings, Shield
} from "lucide-react"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: Shield, label: "My Policies", path: "/dashboard/policies" },
  { icon: CreditCard, label: "Payments", path: "/dashboard/payments" },
  { icon: AlertCircle, label: "Claims", path: "/dashboard/claims" },
  { icon: Tractor, label: "Farm & Assets", path: "/dashboard/assets" },
]

const Sidebar = ({ open, setOpen }) => {
  const location = useLocation()

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-emerald-950 to-green-900
        z-30 transform transition-transform duration-300 flex flex-col
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-black text-white" style={{ fontFamily: "'Sora', sans-serif" }}>
              Bima<span className="text-emerald-300">Smart</span>
            </span>
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-400 rounded-full flex items-center justify-center text-emerald-950 font-bold text-sm">
              KN
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Kamau Njoroge</p>
              <span className="text-xs bg-emerald-400/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">
                🌾 Farmer
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          <p className="text-white/30 text-xs font-semibold uppercase tracking-widest px-3 mb-3">
            Main Menu
          </p>
          {navItems.map((item) => {
            const active = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${active
                    ? "bg-emerald-400 text-emerald-950 shadow-lg shadow-emerald-400/20"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
                {active && <div className="ml-auto w-1.5 h-1.5 bg-emerald-950 rounded-full" />}
              </Link>
            )
          })}

          <div className="pt-4">
            <p className="text-white/30 text-xs font-semibold uppercase tracking-widest px-3 mb-3">
              Account
            </p>
            <Link to="/dashboard/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all">
              <User className="w-4 h-4" /> Profile
            </Link>
            <Link to="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all">
              <Settings className="w-4 h-4" /> Settings
            </Link>
          </div>
        </nav>

        {/* Logout */}
        <div className="px-4 py-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/10 transition-all w-full">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}

const Topbar = ({ setOpen }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-10">
      {/* Left — Mobile menu + Page title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <p className="text-xs text-gray-400 font-medium">Welcome back 👋</p>
          <p className="text-sm font-bold text-gray-800">Kamau Njoroge</p>
        </div>
      </div>

      {/* Right — Notifications + Profile */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 p-1.5 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              KN
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-800">Kamau Njoroge</p>
                <p className="text-xs text-gray-400">Farmer Account</p>
              </div>
              <Link to="/dashboard/profile"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">
                <User className="w-4 h-4" /> My Profile
              </Link>
              <Link to="/dashboard/settings"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900">
                <Settings className="w-4 h-4" /> Settings
              </Link>
              <div className="border-t border-gray-100 mt-1 pt-1">
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 w-full">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar setOpen={setSidebarOpen} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout