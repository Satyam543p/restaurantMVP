import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import MenuPage from './features/menu/MenuPage'
import TrackingPage from './features/order/TrackingPage'
import KDSPage from './features/kds/KDSPage'
import CartDrawer from './features/cart/CartDrawer'
import AuthModal from './features/auth/AuthModal'
import BookingPage from './features/booking/BookingPage'
import { placeOrder } from './features/order/orderSlice'
import { clearCart, toggleDrawer, selectCartItems, selectCartTotal } from './features/cart/cartSlice'
import { setPendingAction, closeAuthModal } from './features/auth/authSlice'

function AppContent() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  
  const { isAuthenticated, pendingAction, modalOpen } = useSelector((state) => state.auth)
  const cartItems = useSelector(selectCartItems)
  const cartTotal = useSelector(selectCartTotal)

  // 1. Post-Authentication Checkout Resume Logic
  useEffect(() => {
    if (isAuthenticated && pendingAction === 'checkout') {
      if (cartItems.length > 0) {
        const orderId = `ORD-${Date.now()}`
        dispatch(placeOrder({ id: orderId, items: cartItems, total: cartTotal }))
        dispatch(clearCart())
        dispatch(toggleDrawer(false))
        
        // Defer navigation to avoid synchronous rendering updates inside effect body
        setTimeout(() => {
          navigate(`/order/${orderId}/tracking`)
        }, 0)
      }
      dispatch(setPendingAction(null))
    }
  }, [isAuthenticated, pendingAction, cartItems, cartTotal, dispatch, navigate])

  const isKdsRoute = location.pathname === '/kds'

  if (isKdsRoute) {
    return <KDSPage />
  }

  return (
    <div className="flex flex-col min-h-screen bg-neutral-dark text-neutral-light selection:bg-accent/30 selection:text-accent font-body">
      <Header />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/order/:orderId/tracking" element={<TrackingPage />} />
          <Route path="*" element={<MenuPage />} />
        </Routes>
      </div>
      <Footer />
      <CartDrawer />
      
      {/* Global Auth Modal under AnimatePresence */}
      <AnimatePresence>
        {modalOpen && (
          <>
            {/* Backdrop Scrim */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => dispatch(closeAuthModal())}
              className="fixed inset-0 bg-black/80 z-50 backdrop-blur-sm"
            />
            <AuthModal />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
