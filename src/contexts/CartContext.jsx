import { createContext, useContext, useEffect, useReducer } from 'react'
import { apiGetCart, apiSyncCart } from '../api/shop'

const CartContext = createContext()

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find((i) => i.id === action.item.id)
      if (exists) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i,
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) }
    case 'REMOVE_ONE': { 
      const currentItem = state.items.find((i) => i.id === action.id)
      if (!currentItem) return state
      if (currentItem.qty === 1) {
         return { ...state, items: state.items.filter((i) => i.id !== action.id) }
      }
      return {
         ...state,
         items: state.items.map((i) => i.id === action.id ? { ...i, qty: i.qty - 1 } : i)
      }
    }
    case 'CLEAR':
      return { ...state, items: [] }
    case 'SET':
      return { ...state, items: action.items }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const user = JSON.parse(localStorage.getItem('current_user') || 'null')
  const userId = user?.userId
  useEffect(() => {
    const loadCart = async () => {
      if (userId) {
        try {
          const serverItems = await apiGetCart(userId)
          if (serverItems && serverItems.length > 0) {
            dispatch({ type: 'SET', items: serverItems })
            return
          }
        } catch (e) { console.error(e) }
      }
      
      const raw = localStorage.getItem('cart')
      if (raw) dispatch({ type: 'SET', items: JSON.parse(raw) })
    }
    loadCart()
  }, [userId])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items))

    if (userId) {
       const syncData = state.items.map(i => ({ id: i.id, qty: i.qty }))
       apiSyncCart(userId, syncData).catch(console.error)
    }
  }, [state.items, userId])

  const addItem = (item) => dispatch({ type: 'ADD', item })
  const removeItem = (id) => dispatch({ type: 'REMOVE', id })
  const removeItemOne = (id) => dispatch({ type: 'REMOVE_ONE', id })
  const clear = () => dispatch({ type: 'CLEAR' })

  const total = state.items.reduce((s, it) => s + it.price * it.qty, 0)

  return (
    <CartContext.Provider value={{ items: state.items, addItem, removeItem, removeItemOne, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)