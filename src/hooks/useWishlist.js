
import { useCallback, useEffect, useState } from 'react'
import { CATEGORIES, STATUS_DONE, STATUS_WANT } from '../constants'

function getStorageKey(email) {
  return `wishlist:items:v1:${encodeURIComponent(email.trim().toLowerCase())}`
}

function loadItems(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey)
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

export function useWishlist(email) {
  const storageKey = email ? getStorageKey(email) : null
  const [items, setItems] = useState(() =>
    storageKey ? loadItems(storageKey) : [],
  )

  useEffect(() => {
    if (!storageKey) return

    setItems(loadItems(storageKey))
  }, [storageKey])

  useEffect(() => {
    if (!storageKey) return

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items))
    } catch {
      // localStorage may be unavailable
    }
  }, [items, storageKey])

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
