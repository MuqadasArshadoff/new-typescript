"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Link from "next/link"

interface UserData {
  userName: string
  userEmail: string
  userRole: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("userData")
    if (!userData) {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    setIsLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userData")
    router.push("/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-destructive text-destructive-foreground rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Logout
          </button>
        </div>

        {/* Welcome Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl p-8 mb-8 shadow-xl"
        >
          <div className="text-center">
            <div className="text-6xl mb-4">👋</div>
            <h2 className="text-3xl font-bold mb-2">Welcome, {user.userName}!</h2>
            <p className="text-lg opacity-90">
              You are logged in as <span className="font-semibold capitalize">{user.userRole}</span>
            </p>
          </div>
        </motion.div>

        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold mb-6 text-foreground">Profile Information</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-foreground/60 font-medium">Username</span>
              <span className="font-semibold text-foreground">{user.userName}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-foreground/60 font-medium">Email</span>
              <span className="font-semibold text-foreground">{user.userEmail}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <span className="text-foreground/60 font-medium">Role</span>
              <span className="font-semibold text-primary capitalize">{user.userRole}</span>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="mt-12 text-center">
          <Link href="/" className="text-primary hover:underline font-semibold">
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
