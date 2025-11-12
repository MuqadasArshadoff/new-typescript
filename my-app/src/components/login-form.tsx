"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import toast from "react-hot-toast"
import { validateEmail, validatePassword } from "@/lib/validation"

interface FormData {
  userEmail: string
  userPassword: string
}

interface FormErrors {
  [key: string]: string
}

export default function LoginForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    userEmail: "",
    userPassword: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!validateEmail(formData.userEmail)) {
      newErrors.userEmail = "Please enter a valid email"
    }

    if (!validatePassword(formData.userPassword)) {
      newErrors.userPassword = "Password must be at least 6 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Check if form is valid
  const isFormValid = (): boolean => {
    return validateEmail(formData.userEmail) && validatePassword(formData.userPassword)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error("Please fix all errors")
      return
    }

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Check if user exists in localStorage
      const allUsers = JSON.parse(localStorage.getItem("allUsers") || "[]")
      const user = allUsers.find((u: any) => u.userEmail === formData.userEmail)

      if (!user) {
        toast.error("Email not found. Please register first.")
        setIsLoading(false)
        return
      }

      // Save user data to localStorage
      localStorage.setItem("userData", JSON.stringify(user))

      toast.success("Login successful! Redirecting...")

      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    } catch (error) {
      toast.error("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-xl p-8"
    >
      <h2 className="text-3xl font-bold mb-8 text-foreground">Sign In</h2>

      {/* Email */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Email <span className="text-destructive">*</span>
        </label>
        <input
          type="email"
          name="userEmail"
          value={formData.userEmail}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userEmail
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="your@email.com"
        />
        {errors.userEmail && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userEmail}
          </motion.p>
        )}
      </motion.div>

      {/* Password */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mb-6">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Password <span className="text-destructive">*</span>
        </label>
        <input
          type="password"
          name="userPassword"
          value={formData.userPassword}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userPassword
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="Enter your password"
        />
        {errors.userPassword && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userPassword}
          </motion.p>
        )}
      </motion.div>

      {/* Submit Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: isFormValid() ? 1.02 : 1 }}
        whileTap={{ scale: isFormValid() ? 0.98 : 1 }}
        type="submit"
        disabled={!isFormValid() || isLoading}
        className={`w-full py-3 px-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
          isFormValid()
            ? "bg-primary text-primary-foreground hover:shadow-lg cursor-pointer"
            : "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
        }`}
      >
        {isLoading ? "Signing In..." : "Sign In"}
      </motion.button>

      {/* Demo Credentials Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="mt-6 p-4 bg-blue-50 rounded-lg border border-primary/20"
      >
        <p className="text-sm text-foreground/70 text-center">
          <span className="font-semibold">Demo Note:</span> Register an account first, then use those credentials to
          login.
        </p>
      </motion.div>
    </motion.form>
  )
}
