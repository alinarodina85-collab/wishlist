import { useCallback, useEffect, useState } from 'react'
import { CATEGORIES, STATUS_DONE, STATUS_WANT } from '../constants'

const STORAGE_KEY = 'wishlist:items:v1'

function loadItems() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item) =>
        item &&
        typeof item.title === 'string' &&
        CATEGORIES.includes(item.category) &&
        (item.status === STATUS_WANT || item.status === STATUS_DONE),
    )
  } catch {
    return []
  }
}

function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `wish-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function useWishlist() {
  const [items, setItems] = useState(loadItems)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // localStorage may be unavailable (private mode / quota) — app still works in memory
    }
  }, [items])

  const addItem = useCallback(({ title, description, category }) => {
    setItems((prev) => [
      {
        id: createId(),
        title: title.trim(),
        description: description.trim(),
        category,
        status: STATUS_WANT,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
  }, [])

  const toggleStatus = useCallback((id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === STATUS_DONE ? STATUS_WANT : STATUS_DONE,
            }
          : item,
      ),
    )
  }, [])

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return { items, addItem, toggleStatus, removeItem }
}
