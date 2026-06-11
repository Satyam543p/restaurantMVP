import { createSlice, createSelector } from '@reduxjs/toolkit'

const initialState = {
  items: [], // [{ id, name, price, image, dietary, quantity, isAvailable }]
  isDrawerOpen: false
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload
      const existingItem = state.items.find(i => i.id === item.id)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ ...item, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      const id = action.payload
      state.items = state.items.filter(item => item.id !== id)
    },
    incrementQty: (state, action) => {
      const id = action.payload
      const existingItem = state.items.find(item => item.id === id)
      if (existingItem) {
        existingItem.quantity += 1
      }
    },
    decrementQty: (state, action) => {
      const id = action.payload
      const existingItem = state.items.find(item => item.id === id)
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1
        } else {
          state.items = state.items.filter(item => item.id !== id)
        }
      }
    },
    toggleDrawer: (state, action) => {
      state.isDrawerOpen = action.payload !== undefined ? action.payload : !state.isDrawerOpen
    },
    clearCart: (state) => {
      state.items = []
    }
  }
})

// Input Selectors
const selectItems = (state) => state.cart.items

// Memoized Selectors
export const selectCartItems = selectItems

export const selectCartItemCount = createSelector(
  [selectItems],
  (items) => items.reduce((count, item) => count + item.quantity, 0)
)

export const selectCartTotal = createSelector(
  [selectItems],
  (items) => items.reduce((total, item) => total + item.quantity * item.price, 0)
)

export const { addItem, removeItem, incrementQty, decrementQty, toggleDrawer, clearCart } = cartSlice.actions
export default cartSlice.reducer
