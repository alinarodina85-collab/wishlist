import { useCallback, useEffect, useState } from 'react'

const AUTH_STORAGE_KEY = 'wishlist:auth:v1'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function loadAuth() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed.email === 'string' && parsed.email) {
      return { email: parsed.email }
    }
    return null
  } catch {
    return null
  }
}

export function useAuth() {
  const [user, setUser] = useState(loadAuth)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ email: user.email }))
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch {
      // localStorage may be unavailable
    }
  }, [user])

  const login = useCallback((email, password) => {
    const nextErrors = {}

    if (!email || !email.trim()) {
      nextErrors.email = 'Введите email'
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Введите корректный email'
    }

    if (!password || !password.trim()) {
      nextErrors.password = 'Введите пароль'
    } else if (password.trim().length < 4) {
      nextErrors.password = 'Пароль должен быть не менее 4 символов'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setUser({ email: email.trim() })
    setErrors({})
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setErrors({})
  }, [])

  return { user, login, logout, errors }
}
