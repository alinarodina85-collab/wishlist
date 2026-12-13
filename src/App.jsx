import React, { useState } from 'react'
import { Header } from './components/Header'
import { WishlistEmpty } from './components/WishlistEmpty'
import { WishCard } from './components/WishCard'
import { AddWishModal } from './components/AddWishModal'
import { LoginForm } from './components/LoginForm'
import { useWishlist } from './hooks/useWishlist'
import { useAuth } from './hooks/useAuth'
import './App.css'

export default function App() {
  const [isModalOpen, setModalOpen] = useState(false)
  const { items, addItem, toggleStatus, removeItem } = useWishlist()
  const { user, login, logout, errors } = useAuth()

  if (!user) {
    return <LoginForm onLogin={login} errors={errors} />
  }

  return (
    <div className="app">
      <Header user={user} onLogout={logout} onAddClick={() => setModalOpen(true)} />

      <main className="wishlist-container">
        {items.length === 0 ? (
          <WishlistEmpty />
        ) : (
          <div className="wishlist">
            {items.map((wish) => (
              <WishCard
                key={wish.id}
                wish={wish}
                onToggle={toggleStatus}
                onDelete={removeItem}
              />
            ))}
          </div>
        )}
      </main>

      <AddWishModal
        opened={isModalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addItem}
      />
    </div>
  )
}
