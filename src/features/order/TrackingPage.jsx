import { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, Link } from 'react-router-dom'
import { ClipboardCheck, UtensilsCrossed, BellRing, ArrowLeft, Calendar, Loader } from 'lucide-react'
import { motion } from 'framer-motion'
import { advanceOrderStatus } from './orderSlice'

// Pre-calculated deterministic coordinates for confetti particles to ensure strict render purity
const DETERMINISTIC_CONFETTI = [...Array(24)].map((_, i) => ({
  id: i,
  duration: 3 + ((i * 1.7) % 2),
  delay: (i * 0.23) % 2,
  left: (i * 4.3) % 100,
  color: ['#D4AF37', '#E5C158', '#0B4230', '#FFFFFF'][i % 4]
}))

export default function TrackingPage() {
  const dispatch = useDispatch()
  const { orderId } = useParams()
  const currentOrder = useSelector((state) => state.order.currentOrder)
  const intervalRef = useRef(null)

  // Auto-progression engine
  useEffect(() => {
    if (currentOrder && currentOrder.id === orderId) {
      if (currentOrder.status !== 'Ready to Serve') {
        if (!intervalRef.current) {
          intervalRef.current = setInterval(() => {
            dispatch(advanceOrderStatus())
          }, 15000)
        }
      } else {
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
          intervalRef.current = null
        }
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [currentOrder, orderId, dispatch])

  if (!currentOrder || currentOrder.id !== orderId) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="p-4 bg-neutral-card border border-neutral-border rounded-full mb-6">
          <Loader className="h-10 w-10 text-accent animate-spin" />
        </div>
        <h2 className="font-heading text-2xl font-bold mb-2">No Active Order Found</h2>
        <p className="text-neutral-light/50 font-body mb-6 max-w-sm">
          We couldn't retrieve tracking information for order {orderId}.
        </p>
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-sm uppercase tracking-wider transition-all duration-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Link>
      </div>
    )
  }

  const statuses = [
    {
      name: 'Order Received',
      icon: ClipboardCheck,
      desc: 'We have received your order and are preparing fresh ingredients.',
      timeText: '0s elapsed'
    },
    {
      name: 'Chef is Cooking',
      icon: UtensilsCrossed,
      desc: 'Our culinary master chefs are working their magic ✨',
      timeText: '15s elapsed'
    },
    {
      name: 'Ready to Serve',
      icon: BellRing,
      desc: 'Your gourmet meal is hot, plated, and ready to serve! 🍽️',
      timeText: '30s elapsed'
    }
  ]

  const currentStatusIndex = statuses.findIndex((s) => s.name === currentOrder.status)
  const showConfetti = currentOrder.status === 'Ready to Serve'

  return (
    <div className="bg-neutral-dark min-h-[90vh] pb-20 relative overflow-hidden">
      {/* Confetti celebration rendering pure deterministic coordinates */}
      {showConfetti && (
        <div className="absolute inset-0 z-0 pointer-events-none flex justify-center items-start">
          <div className="w-full max-w-lg h-96 relative overflow-hidden opacity-45">
            {DETERMINISTIC_CONFETTI.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ y: -50, opacity: 1, rotate: 0 }}
                animate={{ y: 500, opacity: 0, rotate: 360 }}
                transition={{ duration: particle.duration, repeat: Infinity, delay: particle.delay }}
                className="w-2.5 h-2.5 rounded-full absolute"
                style={{
                  left: `${particle.left}%`,
                  backgroundColor: particle.color
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-light/50 hover:text-accent mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Link>

        {/* Order Info Card */}
        <div className="bg-neutral-card rounded-premium border border-neutral-border p-6 sm:p-8 shadow-premium mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-neutral-border/50 pb-6 mb-6">
            <div>
              <span className="text-[10px] sm:text-xs font-bold text-accent uppercase tracking-widest block mb-1">
                Live Order Status
              </span>
              <h1 className="font-heading text-xl sm:text-2xl font-bold text-neutral-light">
                Order #{currentOrder.id.split('-')[1]}
              </h1>
            </div>
            
            <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-light/60 bg-neutral-dark px-4 py-2 rounded-full border border-neutral-border/30">
              <Calendar className="h-4 w-4 text-accent" />
              <span>{new Date(currentOrder.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>

          {/* Stepper Logic */}
          <div className="relative mb-12 mt-6">
            {/* Connection Line */}
            <div className="absolute top-5 left-6 right-6 h-1 bg-neutral-border/40 z-0 rounded-full">
              <div
                className="h-full bg-accent transition-all duration-1000 ease-out rounded-full"
                style={{
                  width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%`
                }}
              />
            </div>

            <div className="relative z-10 flex justify-between">
              {statuses.map((step, idx) => {
                const StepIcon = step.icon
                const isCompleted = idx < currentStatusIndex
                const isActive = idx === currentStatusIndex

                return (
                  <div key={step.name} className="flex flex-col items-center max-w-[80px] sm:max-w-[120px] text-center">
                    <button
                      className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-500 border ${
                        isCompleted
                          ? 'bg-accent border-transparent text-primary shadow-goldGlow'
                          : isActive
                          ? 'bg-primary border-accent text-accent shadow-goldGlow scale-110'
                          : 'bg-neutral-card border-neutral-border text-neutral-light/30'
                      }`}
                      aria-label={step.name}
                    >
                      {isActive ? (
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        >
                          <StepIcon className="h-5 w-5" />
                        </motion.div>
                      ) : (
                        <StepIcon className="h-5 w-5" />
                      )}
                    </button>
                    <span
                      className={`mt-3 text-[10px] sm:text-xs font-bold transition-colors duration-300 ${
                        isActive ? 'text-accent' : isCompleted ? 'text-neutral-light' : 'text-neutral-light/35'
                      }`}
                    >
                      {step.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Current Status Highlight Card */}
          <div className="p-5 rounded-2xl bg-neutral-dark/40 border border-neutral-border/50 text-center mb-8">
            <h3 className="text-sm font-bold text-accent mb-1 uppercase tracking-wider">
              {statuses[currentStatusIndex].name}
            </h3>
            <p className="text-sm sm:text-base text-neutral-light">
              {statuses[currentStatusIndex].desc}
            </p>
          </div>

          {/* Order Summary breakdown */}
          <div className="border-t border-neutral-border/50 pt-6">
            <h3 className="font-heading text-base font-bold text-neutral-light mb-4">Order Summary</h3>
            <div className="space-y-3">
              {currentOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-neutral-light/70 font-body">
                    {item.name} <span className="text-accent font-bold font-mono">x{item.quantity}</span>
                  </span>
                  <span className="font-medium font-mono">₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-neutral-border/30 pt-3 flex justify-between text-base font-bold">
                <span className="text-neutral-light">Total (inc. tax)</span>
                <span className="text-accent font-mono">₹{(currentOrder.total * 1.08).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
