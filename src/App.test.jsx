
import React from 'react'
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import App from './App'

beforeEach(() => {
  cleanup()
  window.localStorage.clear()
})

if (!window.localStorage) {
  Object.defineProperty(window, 'localStorage', {
    value: (() => {
      const data = {}
      return {
        getItem: (key) => data[key] ?? null,
        setItem: (key, value) => { data[key] = String(value) },
        removeItem: (key) => { delete data[key] },
        clear: () => Object.keys(data).forEach((key) => delete data[key]),
      }
    })(),
  })
}

if (!window.matchMedia) {
  window.matchMedia = () => ({
    matches: false,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  })
}

describe('App smoke test', () => {
  it('allows a user to log in and open the wishlist', async () => {
    render(
      <MantineProvider>
        <App />
      </MantineProvider>
    )

    expect(screen.getByText('Вход в Wishlist')).toBeTruthy()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'smoke@mail.com' },
    })

    fireEvent.change(screen.getByPlaceholderText('Введите пароль'), {
      target: { value: '1234' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Войти' }))

    expect(await screen.findByText('Мой список желаний')).toBeTruthy()

    expect(
      screen.getByRole('button', { name: 'Добавить желание' })
    ).toBeTruthy()
  })
})
