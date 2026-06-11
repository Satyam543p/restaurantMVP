import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  toggleDrawer,
  removeItem,
  incrementQty,
  decrementQty,
  clearCart,
  selectCartItems,
  selectCartTotal
} from './cartSlice'
import { openAuthModal, setPendingAction } from '../auth/authSlice'
import { placeOrder } from '../order/orderSlice'

export default function CartDrawer() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isDrawerOpen = useSelector((state) => state.cart.isDrawerOpen)
  const cartItems = useSelector(selectCartItems)
  const cartTotal = useSelector(selectCartTotal)
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  const handleClose = () => {
    dispatch(toggleDrawer(false))
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) return

    if (isAuthenticated) {
      const orderId = `ORD-${Date.now()}`
      dispatch(placeOrder({ id: orderId, items: cartItems, total: cartTotal }))
      dispatch(clearCart())
      dispatch(toggleDrawer(false))
      navigate(`/order/${orderId}/tracking`)
    } else {
      dispatch(setPendingAction('checkout'))
      dispatch(openAuthModal())
    }
  }

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-neutral-card border-l border-neutral-border z-50 shadow-premium flex flex-col"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-neutral-border/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-accent" />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-neutral-light">Your Orders</h2>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-neutral-dark text-neutral-light/60 hover:text-neutral-light transition-colors"
                aria-label="Close Drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-4 no-scrollbar">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-neutral-dark/40 border border-neutral-border/50 hover:border-neutral-border transition-colors duration-200"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-neutral-border/30"
                    />
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-heading text-sm font-bold text-neutral-light truncate mr-2">
                          {item.name}
                        </h4>
                        <span className="text-sm font-bold text-accent">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-light/50 mb-2">₹{item.price.toFixed(2)} each</p>
                      
                      <div className="flex items-center justify-between">
                        {/* Stepper */}
                        <div className="flex items-center bg-neutral-dark/80 border border-neutral-border rounded-full p-0.5">
                          <button
                            onClick={() => dispatch(decrementQty(item.id))}
                            className="w-6 h-6 rounded-full hover:bg-neutral-border text-neutral-light/70 hover:text-accent flex items-center justify-center transition-colors"
                            aria-label="Decrease Quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold text-neutral-light px-2.5">{item.quantity}</span>
                          <button
                            onClick={() => dispatch(incrementQty(item.id))}
                            className="w-6 h-6 rounded-full hover:bg-neutral-border text-neutral-light/70 hover:text-accent flex items-center justify-center transition-colors"
                            aria-label="Increase Quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Remove Action */}
                        <button
                          onClick={() => dispatch(removeItem(item.id))}
                          className="p-1.5 rounded-full hover:bg-red-500/10 text-neutral-light/40 hover:text-red-400 transition-colors"
                          aria-label="Remove Item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-center py-12 px-4">
                  <div className="p-4 rounded-full bg-primary-light/10 border border-accent/15 mb-4 shadow-inner">
                    <ShoppingBag className="h-10 w-10 text-accent/60" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-neutral-light mb-1">Your table is empty</h3>
                  <p className="text-xs text-neutral-light/50 font-body max-w-[240px]">
                    Select from our fine culinary offerings to start your order.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-4 sm:p-6 border-t border-neutral-border bg-neutral-dark/40">
                <div className="space-y-2.5 mb-6">
                  <div className="flex justify-between text-sm text-neutral-light/60">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-neutral-light/60">
                    <span>Estimated Tax (8%)</span>
                    <span>₹{(cartTotal * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-neutral-border/50 pt-2.5 flex justify-between text-base font-bold text-neutral-light">
                    <span>Total Amount</span>
                    <span className="text-accent">₹{(cartTotal * 1.08).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-sm uppercase tracking-wider transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-goldGlow border-b border-accent-dark/30"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
