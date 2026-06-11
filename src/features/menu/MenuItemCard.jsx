import { useDispatch, useSelector } from 'react-redux'
import { Plus, Minus, ShoppingCart, Award } from 'lucide-react'
import { addItem, incrementQty, decrementQty } from '../cart/cartSlice'
import { spawnCartParticles } from '../../utils/effects'

export default function MenuItemCard({ item }) {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const cartItem = cartItems.find((i) => i.id === item.id)
  const quantity = cartItem ? cartItem.quantity : 0

  const handleAdd = (e) => {
    dispatch(addItem(item))
    spawnCartParticles(e.clientX, e.clientY)
  }

  const handleIncrement = (e) => {
    dispatch(incrementQty(item.id))
    spawnCartParticles(e.clientX, e.clientY)
  }

  const handleDecrement = () => {
    dispatch(decrementQty(item.id))
  }

  // Handle local card cursor tracking glow variables
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className="group premium-glow-card bg-neutral-card rounded-premium border border-neutral-border overflow-hidden hover:border-accent/40 shadow-premium hover:shadow-premiumHover hover:-translate-y-1 transition-all duration-300 flex flex-col h-full z-10"
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-dark z-20">
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-neutral-dark/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center gap-2">
            <span className="px-4 py-2 border border-accent/30 rounded-full text-xs font-bold text-accent tracking-widest uppercase bg-primary-dark/80 shadow-goldGlow">
              Sold Out
            </span>
          </div>
        )}

        <img
          src={item.image}
          alt={item.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
            !item.isAvailable ? 'opacity-40 grayscale' : 'opacity-85'
          }`}
          loading="lazy"
        />

        {/* Decorative Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-card via-transparent to-transparent opacity-60"></div>

        {/* Floating Badges */}
        <div className="absolute top-3 left-3 z-10 flex gap-2">
          {/* Dietary Indicator */}
          <span className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-neutral-card/90 backdrop-blur-md border border-neutral-border text-[10px] font-bold tracking-wide uppercase">
            {item.dietary === 'veg' ? (
              <>
                <span className="flex-shrink-0 flex items-center justify-center border border-green-600 p-[2px] h-3.5 w-3.5 rounded-sm bg-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-600"></span>
                </span>
                <span className="text-green-400">Veg</span>
              </>
            ) : (
              <>
                <span className="flex-shrink-0 flex items-center justify-center border border-amber-800 p-[2px] h-3.5 w-3.5 rounded-sm bg-white">
                  <span className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[6px] border-b-amber-800"></span>
                </span>
                <span className="text-red-400">Non-Veg</span>
              </>
            )}
          </span>
        </div>

        {item.isChefSpecial && item.isAvailable && (
          <div className="absolute top-3 right-3 z-10">
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent text-primary text-[10px] font-bold uppercase tracking-wider shadow-goldGlow">
              <Award className="h-3 w-3" />
              Chef's Choice
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-grow z-20">
        <div className="flex justify-between items-start gap-2 mb-1">
          <h3 className="font-heading text-lg font-bold text-neutral-light leading-tight group-hover:text-accent transition-colors duration-200">
            {item.name}
          </h3>
          <span className="text-base font-bold text-accent tracking-tight flex-shrink-0">
            ₹{item.price.toFixed(2)}
          </span>
        </div>
        
        <p className="text-xs sm:text-sm text-neutral-light/60 font-body mb-3 flex-grow line-clamp-2">
          {item.description}
        </p>

        {/* Sensory tags & Wine pairing (Stable height layout reveal) */}
        <div className="h-[60px] flex flex-col justify-center border-t border-neutral-border/20 pt-2 transition-all duration-300 opacity-80 group-hover:opacity-100">
          <div className="flex gap-1.5 flex-wrap mb-1.5">
            {item.sensoryTags?.map((tag) => (
              <span key={tag} className="text-[9px] bg-accent/5 border border-accent/15 px-2 py-0.5 rounded text-accent/80 font-mono tracking-tight">
                {tag}
              </span>
            ))}
          </div>
          {item.winePairing && (
            <p className="text-[10px] text-accent/75 font-mono flex items-center gap-1 truncate">
              <span className="text-xs">🍷</span>
              <span className="text-neutral-light/40">Pairing:</span>
              <span className="truncate">{item.winePairing}</span>
            </p>
          )}
        </div>

        {/* Card Footer Actions */}
        <div className="mt-auto pt-2">
          {!item.isAvailable ? (
            <button
              disabled
              className="w-full py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-neutral-border/40 text-neutral-light/30 border border-neutral-border/20 cursor-not-allowed"
            >
              Unavailable
            </button>
          ) : quantity > 0 ? (
            <div className="flex items-center justify-between bg-neutral-dark/60 border border-neutral-border rounded-full p-1 w-full shadow-inner animate-fadeIn">
              <button
                onClick={handleDecrement}
                className="w-8 h-8 rounded-full bg-neutral-border/40 hover:bg-neutral-border text-neutral-light hover:text-accent flex items-center justify-center transition-all duration-200 active:scale-90"
                aria-label="Decrease Quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-bold text-sm text-neutral-light px-2" aria-live="polite">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="w-8 h-8 rounded-full bg-neutral-border/40 hover:bg-neutral-border text-neutral-light hover:text-accent flex items-center justify-center transition-all duration-200 active:scale-90"
                aria-label="Increase Quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="w-full py-2.5 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-goldGlow border-b border-accent-dark/30"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add To Cart
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
