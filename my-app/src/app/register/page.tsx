"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import RegisterForm from "@/components/register-form"

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary to-blue-600 text-white flex-col items-center justify-center p-12"
      >
        <div className="text-center">
          <div className="text-9xl mb-8 animate-bounce">📝</div>
          <h2 className="text-5xl font-bold mb-6">Join Our Community</h2>
          <p className="text-xl opacity-90 max-w-md leading-relaxed">
            Create your account and unlock amazing features. Get started in seconds with our secure authentication
            system.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full lg:w-1/2 flex flex-col items-center justify-center p-4 sm:p-8 h-screen"
      >
        <div className="w-full max-w-md overflow-y-auto max-h-screen">
          <RegisterForm />

          <p className="text-center mt-6 text-foreground/60">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  )
}
