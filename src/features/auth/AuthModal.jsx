import { useState, useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { X, Loader } from 'lucide-react'
import { motion } from 'framer-motion'
import { closeAuthModal, authenticateUser } from './authSlice'

export default function AuthModal() {
  const dispatch = useDispatch()
  const { isLoading } = useSelector((state) => state.auth)

  const [activeTab, setActiveTab] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const modalRef = useRef(null)

  // Esc key press event handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        dispatch(closeAuthModal())
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [dispatch])

  // Focus trap implementation
  useEffect(() => {
    const currentModalRef = modalRef.current
    if (currentModalRef) {
      const focusableElements = currentModalRef.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (focusableElements.length > 0) {
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        const handleTabTrap = (e) => {
          if (e.key === 'Tab') {
            if (e.shiftKey) {
              if (document.activeElement === firstElement) {
                lastElement.focus()
                e.preventDefault()
              }
            } else {
              if (document.activeElement === lastElement) {
                firstElement.focus()
                e.preventDefault()
              }
            }
          }
        }

        firstElement.focus()
        currentModalRef.addEventListener('keydown', handleTabTrap)
        return () => {
          currentModalRef.removeEventListener('keydown', handleTabTrap)
        }
      }
    }
  }, [])

  const handleClose = () => {
    dispatch(closeAuthModal())
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email || !password || (activeTab === 'signup' && !name)) {
      setError('Please fill in all required fields.')
      return
    }

    dispatch(authenticateUser({ name, email, password }))
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
      <motion.div
        ref={modalRef}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-neutral-card border border-neutral-border rounded-premium w-full max-w-md shadow-premium p-6 sm:p-8 relative pointer-events-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-dark text-neutral-light/50 hover:text-neutral-light transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Title & Tabs */}
        <div className="text-center mb-6">
          <h2 id="auth-modal-title" className="font-heading text-2xl font-bold text-neutral-light mb-4">
            Welcome to The Local Table
          </h2>
          
          <div className="flex bg-neutral-dark/80 p-1 rounded-full border border-neutral-border/50">
            <button
              type="button"
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'login'
                  ? 'bg-accent text-primary shadow-md'
                  : 'text-neutral-light/60 hover:text-neutral-light'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'signup'
                  ? 'bg-accent text-primary shadow-md'
                  : 'text-neutral-light/60 hover:text-neutral-light'
              }`}
            >
              Register
            </button>
          </div>
        </div>

        {/* Form content */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg" role="alert">
              {error}
            </div>
          )}

          {activeTab === 'signup' && (
            <div className="space-y-1">
              <label htmlFor="auth-name" className="text-xs font-semibold text-neutral-light/70 block">
                Full Name <span className="text-accent">*</span>
              </label>
              <input
                id="auth-name"
                type="text"
                required
                placeholder="e.g. Satyam Pandey"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
                className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
              />
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="auth-email" className="text-xs font-semibold text-neutral-light/70 block">
              Email Address <span className="text-accent">*</span>
            </label>
            <input
              id="auth-email"
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              autoComplete="email"
              className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="auth-password" className="text-xs font-semibold text-neutral-light/70 block">
              Password <span className="text-accent">*</span>
            </label>
            <input
              id="auth-password"
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              autoComplete="current-password"
              className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-6 py-3 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-goldGlow border-b border-accent-dark/30 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Authenticating...
              </>
            ) : activeTab === 'login' ? (
              'Sign In'
            ) : (
              'Create Account'
            )}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
