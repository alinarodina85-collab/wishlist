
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

const getStorageKey = (email) =>
  `wishlist:items:v1:${encodeURIComponent(email.trim().toLowerCase())}`

function TestApp({ email }) {
  const { items, addItem, toggleStatus, removeItem } = useWishlist(email)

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
    render(<TestApp email="first@mail.com" />)
    expect(screen.getByTestId('items').textContent).toBe('[]')
  })

  it('adds an item and trims its text', async () => {
    render(<TestApp email="first@mail.com" />)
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
    render(<TestApp email="first@mail.com" />)
    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Toggle'))

    await waitFor(() => {
      const items = JSON.parse(screen.getByTestId('items').textContent)
      expect(items[0].status).toBe(STATUS_DONE)
    })
  })

  it('removes an item', async () => {
    render(<TestApp email="first@mail.com" />)
    fireEvent.click(screen.getByText('Add'))
    fireEvent.click(screen.getByText('Remove'))

    await waitFor(() => {
      expect(screen.getByTestId('items').textContent).toBe('[]')
    })
  })

  it('handles invalid data in localStorage', () => {
    window.localStorage.setItem(
      getStorageKey('first@mail.com'),
      '{invalid json',
    )
    render(<TestApp email="first@mail.com" />)
    expect(screen.getByTestId('items').textContent).toBe('[]')
  })

  it('keeps different users wishes separate', async () => {
    const firstUser = render(<TestApp email="first@mail.com" />)

    fireEvent.click(screen.getByText('Add'))

    await waitFor(() => {
      expect(JSON.parse(screen.getByTestId('items').textContent)).toHaveLength(1)
    })

    firstUser.unmount()

    render(<TestApp email="second@mail.com" />)

    expect(screen.getByTestId('items').textContent).toBe('[]')
  })

  it('restores a users wishes after returning to their account', async () => {
    const firstUser = render(<TestApp email="first@mail.com" />)

    fireEvent.click(screen.getByText('Add'))

    await waitFor(() => {
      expect(JSON.parse(screen.getByTestId('items').textContent)).toHaveLength(1)
    })

    firstUser.unmount()

    const secondUser = render(<TestApp email="second@mail.com" />)
    expect(screen.getByTestId('items').textContent).toBe('[]')
    secondUser.unmount()

    render(<TestApp email="first@mail.com" />)

    await waitFor(() => {
      const items = JSON.parse(screen.getByTestId('items').textContent)
      expect(items).toHaveLength(1)
      expect(items[0].title).toBe('Test wish')
    })
  })
})
