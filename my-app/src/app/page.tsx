"use client"

import Link from "next/link"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-primary">Welcome to Auth System</h1>
        <p className="text-xl text-foreground/60 mb-8 max-w-2xl">
          Secure authentication with modern design and smooth interactions
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/login"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-8 py-3 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Register
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
