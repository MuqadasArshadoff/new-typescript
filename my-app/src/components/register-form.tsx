"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import toast from "react-hot-toast"
import { validateEmail, validatePassword, validateUsername } from "@/lib/validation"

interface FormData {
  userName: string
  userEmail: string
  userPassword: string
  confirmPassword: string
  userAddress: string
  userPhoneNumber: string
  userRole: string
  userProfileImage: File | null
}

interface FormErrors {
  [key: string]: string
}

export default function RegisterForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    userName: "",
    userEmail: "",
    userPassword: "",
    confirmPassword: "",
    userAddress: "",
    userPhoneNumber: "",
    userRole: "Buyer",
    userProfileImage: null,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!validateUsername(formData.userName)) {
      newErrors.userName = "Username must be at least 3 characters"
    }

    if (!validateEmail(formData.userEmail)) {
      newErrors.userEmail = "Please enter a valid email"
    }

    if (!validatePassword(formData.userPassword)) {
      newErrors.userPassword = "Password must be at least 6 characters"
    }

    if (formData.userPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    if (!formData.userAddress.trim()) {
      newErrors.userAddress = "Address is required"
    }

    if (!formData.userPhoneNumber.trim()) {
      newErrors.userPhoneNumber = "Phone number is required"
    }

    if (!formData.userRole) {
      newErrors.userRole = "Please select a role"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Check if form is valid
  const isFormValid = (): boolean => {
    return (
      formData.userName.length >= 3 &&
      validateEmail(formData.userEmail) &&
      validatePassword(formData.userPassword) &&
      formData.userPassword === formData.confirmPassword &&
      formData.userAddress.trim() !== "" &&
      formData.userPhoneNumber.trim() !== "" &&
      formData.userRole !== ""
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    const newErrors = { ...errors }

    if (name === "confirmPassword" || name === "userPassword") {
      if (name === "confirmPassword" && value && formData.userPassword && value !== formData.userPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      } else if (name === "userPassword" && formData.confirmPassword && value && value !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      } else {
        delete newErrors.confirmPassword
      }
    }

    // Clear other field errors when user starts typing
    if (errors[name] && name !== "confirmPassword") {
      delete newErrors[name]
    }

    setErrors(newErrors)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        userProfileImage: e.target.files![0],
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

      // Save user data to localStorage (in real app, send to backend)
      const userData = {
        userName: formData.userName,
        userEmail: formData.userEmail,
        userRole: formData.userRole,
      }

      localStorage.setItem("userData", JSON.stringify(userData))
      localStorage.setItem(
        "allUsers",
        JSON.stringify([...JSON.parse(localStorage.getItem("allUsers") || "[]"), userData]),
      )

      toast.success("Account created successfully! Redirecting...")

      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    } catch (error) {
      toast.error("Registration failed. Please try again.")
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
      <h2 className="text-3xl font-bold mb-8 text-foreground">Create Account</h2>

      {/* Username */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Username <span className="text-destructive">*</span>
        </label>
        <input
          type="text"
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userName
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="Enter your username"
        />
        {errors.userName && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userName}
          </motion.p>
        )}
      </motion.div>

      {/* Email */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mb-5">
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
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-5">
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
          placeholder="At least 6 characters"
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

      {/* Confirm Password */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Confirm Password <span className="text-destructive">*</span>
        </label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.confirmPassword
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="Confirm your password"
        />
        {errors.confirmPassword && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.confirmPassword}
          </motion.p>
        )}
      </motion.div>

      {/* Address */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Address <span className="text-destructive">*</span>
        </label>
        <input
          type="text"
          name="userAddress"
          value={formData.userAddress}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userAddress
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="123 Main Street, City, State"
        />
        {errors.userAddress && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userAddress}
          </motion.p>
        )}
      </motion.div>

      {/* Phone Number */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Phone Number <span className="text-destructive">*</span>
        </label>
        <input
          type="tel"
          name="userPhoneNumber"
          value={formData.userPhoneNumber}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userPhoneNumber
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
          placeholder="(123) 456-7890"
        />
        {errors.userPhoneNumber && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userPhoneNumber}
          </motion.p>
        )}
      </motion.div>

      {/* Role */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-5">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Account Type <span className="text-destructive">*</span>
        </label>
        <select
          name="userRole"
          value={formData.userRole}
          onChange={handleChange}
          className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
            errors.userRole
              ? "border-destructive focus:border-destructive bg-red-50"
              : "border-border focus:border-primary"
          }`}
        >
          <option value="Buyer">Buyer</option>
          <option value="factory-admin">Factory Admin</option>
          <option value="store-admin">Store Admin</option>
        </select>
        {errors.userRole && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-destructive text-sm mt-1"
          >
            {errors.userRole}
          </motion.p>
        )}
      </motion.div>

      {/* Profile Image */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mb-6">
        <label className="block text-sm font-semibold text-foreground mb-2">Profile Image (Optional)</label>
        <input
          type="file"
          name="userProfileImage"
          onChange={handleFileChange}
          accept="image/*"
          className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none transition-all focus:border-primary"
        />
      </motion.div>

      {/* Submit Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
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
        {isLoading ? "Creating Account..." : "Create Account"}
      </motion.button>
    </motion.form>
  )
}
