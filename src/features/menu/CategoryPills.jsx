import { useSelector, useDispatch } from 'react-redux'
import { setCategory } from './menuSlice'

const CATEGORIES = ["All", "Starters", "Mains", "Sides", "Desserts", "Beverages"]

export default function CategoryPills() {
  const dispatch = useDispatch()
  const activeCategory = useSelector((state) => state.menu.activeCategory)

  return (
    <div className="sticky top-[73px] z-40 bg-neutral-dark/90 backdrop-blur-md border-b border-neutral-border/50 py-3 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory.toLowerCase() === category.toLowerCase()
            return (
              <button
                key={category}
                onClick={() => dispatch(setCategory(category))}
                className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 transform active:scale-95 ${
                  isActive
                    ? 'bg-accent text-primary font-bold shadow-goldGlow scale-105 border-transparent'
                    : 'bg-neutral-card text-neutral-light/85 border border-neutral-border hover:border-accent/50 hover:text-accent'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
