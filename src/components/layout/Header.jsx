import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag, User, LogOut, ChefHat, CalendarDays } from 'lucide-react'
import { openAuthModal, logoutUser } from '../../features/auth/authSlice'
import { toggleDrawer, selectCartItemCount } from '../../features/cart/cartSlice'

export default function Header() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const cartItemCount = useSelector(selectCartItemCount)
  const [scrolled, setScrolled] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogoClick = () => {
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-dark/95 backdrop-blur-md border-b border-neutral-border py-3 shadow-premium'
          : 'bg-neutral-dark/80 backdrop-blur-md border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
          <ChefHat className="h-6 w-6 text-accent animate-pulse" />
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-wide bg-gradient-to-r from-accent via-accent-light to-accent bg-clip-text text-transparent">
            The Local Table
          </span>
        </div>

        {/* Right Nav Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Table Reservation CTA */}
          <Link
            to="/book"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-primary hover:shadow-goldGlow transition-all duration-300 text-sm font-semibold tracking-wide"
          >
            <CalendarDays className="h-4 w-4 flex-shrink-0" />
            <span className="hidden sm:inline">Reserve Table</span>
            <span className="sm:hidden">Book</span>
          </Link>

          {/* User Profile / Auth Toggle */}
          <div className="relative">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-light/30 border border-accent/20 text-neutral-light hover:border-accent/50 hover:bg-primary-light/50 transition-all duration-200 text-sm focus:outline-none"
                  aria-haspopup="true"
                  aria-expanded={showDropdown}
                >
                  <User className="h-4 w-4 text-accent" />
                  <span className="hidden sm:inline font-medium max-w-[120px] truncate">{user?.name}</span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl bg-neutral-card border border-neutral-border shadow-premium py-1 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-neutral-border/50">
                      <p className="text-xs text-neutral-light/50">Signed in as</p>
                      <p className="text-sm font-semibold truncate text-neutral-light">{user?.name}</p>
                    </div>
                    <button
                      onClick={() => {
                        dispatch(logoutUser())
                        setShowDropdown(false)
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-neutral-dark/50 flex items-center gap-2 transition-colors duration-150"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => dispatch(openAuthModal())}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-border text-neutral-light/90 hover:border-accent hover:text-accent hover:shadow-goldGlow transition-all duration-300 text-sm font-medium"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}
          </div>

          {/* Cart Icon & Badge */}
          <button
            onClick={() => dispatch(toggleDrawer(true))}
            className="relative p-2.5 rounded-full border border-neutral-border text-neutral-light/90 hover:border-accent hover:text-accent hover:shadow-goldGlow transition-all duration-300"
            aria-label="Open Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-primary animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
