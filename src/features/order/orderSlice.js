import { createSlice } from '@reduxjs/toolkit'

const ORDER_STATUSES = ["Order Received", "Chef is Cooking", "Ready to Serve"]

const initialState = {
  currentOrder: null, // { id, items, total, status, createdAt }
  orderHistory: []
}

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const { items, total } = action.payload
      const newOrder = {
        id: `ORD-${Date.now()}`,
        items,
        total,
        status: ORDER_STATUSES[0],
        createdAt: new Date().toISOString()
      }
      state.currentOrder = newOrder
      state.orderHistory.push(newOrder)
    },
    advanceOrderStatus: (state, action) => {
      const orderId = action.payload
      const targetOrder = orderId
        ? state.orderHistory.find(o => o.id === orderId)
        : state.currentOrder

      if (targetOrder) {
        const currentIndex = ORDER_STATUSES.indexOf(targetOrder.status)
        if (currentIndex !== -1 && currentIndex < ORDER_STATUSES.length - 1) {
          const nextStatus = ORDER_STATUSES[currentIndex + 1]
          targetOrder.status = nextStatus
          
          // Keep currentOrder in sync if it is the target
          if (state.currentOrder && state.currentOrder.id === targetOrder.id) {
            state.currentOrder.status = nextStatus
          }
          
          // Keep history in sync
          const historyIndex = state.orderHistory.findIndex(o => o.id === targetOrder.id)
          if (historyIndex !== -1) {
            state.orderHistory[historyIndex].status = nextStatus
          }
        }
      }
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null
    }
  }
})

export const { placeOrder, advanceOrderStatus, clearCurrentOrder } = orderSlice.actions
export default orderSlice.reducer
