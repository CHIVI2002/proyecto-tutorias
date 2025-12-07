"use client"

import { useState } from "react"
import Sidebar from "@/components/dashboard/sidebar"
import WelcomeSection from "@/components/dashboard/welcome-section"
import TutoringCards from "@/components/dashboard/tutoring-cards"

export default function DashboardPage() {
  const [studentName] = useState("María García")

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <WelcomeSection studentName={studentName} />
          <TutoringCards />
        </div>
      </main>
    </div>
  )
}
