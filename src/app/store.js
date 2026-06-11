import { configureStore } from '@reduxjs/toolkit'
import menuReducer from '../features/menu/menuSlice'
import cartReducer from '../features/cart/cartSlice'
import authReducer from '../features/auth/authSlice'
import orderReducer from '../features/order/orderSlice'
import bookingReducer from '../features/booking/bookingSlice'

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    cart: cartReducer,
    auth: authReducer,
    order: orderReducer,
    booking: bookingReducer
  }
})

export default store
