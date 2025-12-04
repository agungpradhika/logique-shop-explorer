import { createContext, useContext, useEffect, useReducer } from 'react'
import type { FC, ReactNode } from 'react'
import type { CartState } from '../types/cart'
import type { Product } from '../types/product'

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'INCREMENT'; productId: number }
  | { type: 'DECREMENT'; productId: number }
  | { type: 'REMOVE'; productId: number }
  | { type: 'SET'; state: CartState }

const CartContext = createContext<{
  state: CartState
  addItem: (product: Product) => void
  increment: (productId: number) => void
  decrement: (productId: number) => void
  remove: (productId: number) => void
  setState: (state: CartState) => void
} | null>(null)

const initialState: CartState = {
  items: [],
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET':
      return action.state
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.product.id === action.product.id)
      if (existing) {
        return {
          items: state.items.map(i =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        }
      }
      return {
        items: [...state.items, { product: action.product, quantity: 1 }],
      }
    }
    case 'INCREMENT':
      return {
        items: state.items.map(i =>
          i.product.id === action.productId
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        ),
      }
    case 'DECREMENT':
      return {
        items: state.items
          .map(i =>
            i.product.id === action.productId
              ? { ...i, quantity: i.quantity - 1 }
              : i,
          )
          .filter(i => i.quantity > 0),
      }
    case 'REMOVE':
      return {
        items: state.items.filter(i => i.product.id !== action.productId),
      }
    default:
      return state
  }
}

const STORAGE_KEY = 'shop-explorer-cart'

export const CartProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed: CartState = JSON.parse(stored)
        dispatch({ type: 'SET', state: parsed })
      } catch {
        // ignore
      }
    }
  }, [])

  // save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = {
    state,
    addItem: (product: Product) => dispatch({ type: 'ADD_ITEM', product }),
    increment: (productId: number) => dispatch({ type: 'INCREMENT', productId }),
    decrement: (productId: number) => dispatch({ type: 'DECREMENT', productId }),
    remove: (productId: number) => dispatch({ type: 'REMOVE', productId }),
    setState: (state: CartState) => dispatch({ type: 'SET', state }),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
