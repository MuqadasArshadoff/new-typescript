// Email validation
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Password validation - minimum 6 characters
export const validatePassword = (password: string): boolean => {
  return password.length >= 6
}

// Username validation - minimum 3 characters
export const validateUsername = (username: string): boolean => {
  return username.length >= 3
}
