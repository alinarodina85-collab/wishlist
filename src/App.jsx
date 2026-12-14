
import React, { useState } from 'react'
import { SegmentedControl } from '@mantine/core'
import { Header } from './components/Header'
import { WishlistEmpty } from './components/WishlistEmpty'
import { WishCard } from './components/WishCard'
import { AddWishModal } from './components/AddWishModal'
import { LoginForm } from './components/LoginForm'
import { useWishlist } from './hooks/useWishlist'
import { useAuth } from './hooks/useAuth'
import { STATUS_DONE, STATUS_WANT } from './constants'
import './App.css'

function WishlistPage({ user, onLogout }) {
  const [isModalOpen, setModalOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState('all')
  const { items, addItem, toggleStatus, removeItem } = useWishlist(user.email)

  const completed = items.filter((item) => item.status === STATUS_DONE).length
  const remaining = items.length - completed
  const progress = items.length
    ? Math.round((completed / items.length) * 100)
    : 0

  const filteredItems = items.filter((item) => {
    if (statusFilter === 'want') return item.status === STATUS_WANT
    if (statusFilter === 'done') return item.status === STATUS_DONE
    return true
  })

  return (
    <div className="app">
      <Header
        user={user}
        onLogout={onLogout}
        onAddClick={() => setModalOpen(true)}
      />

      <main className="wishlist-container">
        <section className="wishlist-stats">
          <h2>Мой прогресс</h2>
          <div className="stats-numbers">
            <div>Всего желаний: <strong>{items.length}</strong></div>
            <div>Выполнено: <strong>{completed}</strong></div>
            <div>Осталось: <strong>{remaining}</strong></div>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p>Выполнено: {progress}%</p>
        </section>

        {items.length === 0 ? (
          <WishlistEmpty />
        ) : (
          <>
            <SegmentedControl
              fullWidth
              mb="md"
              value={statusFilter}
              onChange={setStatusFilter}
              data={[
                { label: 'Все', value: 'all' },
                { label: 'Хочу', value: 'want' },
                { label: 'Выполнено', value: 'done' },
              ]}
            />

            {filteredItems.length === 0 ? (
              <p>В этой категории пока нет желаний.</p>
            ) : (
              <div className="wishlist">
                {filteredItems.map((wish) => (
                  <WishCard
                    key={wish.id}
                    wish={wish}
                    onToggle={toggleStatus}
                    onDelete={removeItem}
                  />
                ))}
              </div>
            )}
          </>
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

export default function App() {
  const { user, login, logout, errors } = useAuth()

  if (!user) {
    return <LoginForm onLogin={login} errors={errors} />
  }

  return (
    <WishlistPage
      key={user.email.trim().toLowerCase()}
      user={user}
      onLogout={logout}
    />
  )
}
