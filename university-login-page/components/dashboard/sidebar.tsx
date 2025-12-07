"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Home, Calendar, User, LogOut } from "lucide-react"

const menuItems = [
  { href: "/dashboard", label: "Inicio", icon: Home },
  { href: "/dashboard/my-tutoring", label: "Mis tutorías", icon: Calendar },
  { href: "/dashboard/profile", label: "Perfil", icon: User },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white min-h-screen p-6 shadow-lg">
      {/* Logo/Brand */}
      <div className="flex items-center gap-3 mb-12">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-blue-600" />
        </div>
        <h1 className="text-xl font-bold">Tutorías</h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive ? "bg-white text-blue-600 font-semibold" : "text-blue-100 hover:bg-blue-500"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Logout Button */}
      <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-red-500 hover:bg-red-600 transition-colors mt-8">
        <LogOut className="w-5 h-5" />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  )
}
