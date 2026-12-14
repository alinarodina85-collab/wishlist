
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { useWishlist } from './useWishlist'
import { CATEGORIES, STATUS_DONE, STATUS_WANT } from '../constants'

const storage = (() => {
  let data = {}

  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value)
    },
    removeItem: (key) => {
      delete data[key]
    },
    clear: () => {
      data = {}
    },
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: storage,
  configurable: true,
})
const STORAGE_KEY = 'wishlist:items:v1'

function TestApp() {
  const { items, addItem, toggleStatus, removeItem } = useWishlist()

  return (
    <div>
      <output data-testid="items">{JSON.stringify(items)}</output>
      <button onClick={() => addItem({
        title: '  Test wish  ',
        description: '  Test description  ',
        category: CATEGORIES[0],
      })}>
        Add
      </button>
      <button onClick={() => toggleStatus(items[0]?.id)}>Toggle</button>
      <button onClick={() => removeItem(items[0]?.id)}>Remove</button>
    </div>
  )
}

beforeEach(() => {
  window.localStorage.clear()
})

afterEach(() => {
  cleanup()
})

describe('useWishlist', () => {
  it('starts with an empty list', () => {
    render(<TestApp />)
    expect(screen.getByTestId('items').textContent).toBe('[]')
  })

  it('adds an item and trims its text', async () => {
    render(<TestApp />)
    fireEvent.click(screen.getByText('Add'))

    await waitFor(() => {
      const items = JSON.parse(screen.getByTestId('items').textContent)
      expect(items).toHaveLength(1)
      expect(items[0].title).toBe('Test wish')
      expect(items[0].description).toBe('Test description')
      expect(items[0].status).toBe(STATUS_WANT)
    })
  })

  it('changes an item status', async () => {
    render(<TestApp />)
    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Toggle'))

    await waitFor(() => {
      const items = JSON.parse(screen.getByTestId('items').textContent)
      expect(items[0].status).toBe(STATUS_DONE)
    })
  })

  it('removes an item', async () => {
    render(<TestApp />)
    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Remove'))

    await waitFor(() => {
      expect(screen.getByTestId('items').textContent).toBe('[]')
    })
  })

  it('handles invalid data in window.localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{invalid json')
    render(<TestApp />)
    expect(screen.getByTestId('items').textContent).toBe('[]')
  })
})