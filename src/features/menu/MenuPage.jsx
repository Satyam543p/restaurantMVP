import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { CalendarDays, Sparkles } from 'lucide-react'
import CategoryPills from './CategoryPills'
import DietaryFilter from './DietaryFilter'
import MenuItemCard from './MenuItemCard'

export default function MenuPage() {
  const { items, activeFilter, activeCategory } = useSelector((state) => state.menu)

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory.toLowerCase() === 'all' ||
      item.category.toLowerCase() === activeCategory.toLowerCase()
    const matchesDietary =
      activeFilter.toLowerCase() === 'all' ||
      (activeFilter.toLowerCase() === 'veg' && item.dietary.toLowerCase() === 'veg') ||
      (activeFilter.toLowerCase() === 'non-veg' && item.dietary.toLowerCase() === 'non-veg')
    return matchesCategory && matchesDietary
  })

  return (
    <div className="bg-neutral-dark min-h-screen">
      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600"
          alt="Premium Dining Banner"
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-pulse"
          style={{ animationDuration: '8s' }}
        />
        <div className="relative z-20 text-center px-4 max-w-3xl">
          <span className="text-accent text-xs sm:text-sm font-bold tracking-widest uppercase mb-2 block bg-accent/10 px-3 py-1 rounded-full w-max mx-auto border border-accent/20">
            Fine Culinary Experience
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold text-neutral-light tracking-tight mb-3">
            The Local Table
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-neutral-light/80 font-body leading-relaxed max-w-xl mx-auto">
            Chef-crafted artisanal delicacies made from locally-sourced ingredients, prepared to perfection.
          </p>
        </div>
      </section>

      <CategoryPills />
      <DietaryFilter />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div key={item.id} className="animate-fadeIn">
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-neutral-card rounded-premium border border-[#2c2c2e] p-8 max-w-md mx-auto">
            <p className="text-neutral-light/50 font-body text-base mb-4">
              We couldn't find any dishes matching your exact selection.
            </p>
            <button
              onClick={() => {
                // Adjust filter or offer reset guidance
              }}
              className="text-accent hover:underline text-sm font-bold"
            >
              Try adjusting your dietary or category filters.
            </button>
          </div>
        )}

        {/* Elegant Table Reservation CTA Banner */}
        <section className="mt-16 sm:mt-24 bg-gradient-to-br from-primary-light/60 to-primary-dark/95 border border-accent/20 rounded-premium p-8 sm:p-12 relative overflow-hidden shadow-premium hover:border-accent/40 transition-all duration-500 group">
          {/* Subtle gold grid/circle graphics in background */}
          <div className="absolute right-0 bottom-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none group-hover:bg-accent/10 transition-all duration-700"></div>
          <div className="absolute left-10 top-10 w-40 h-40 bg-accent/2 rounded-full blur-2xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 border border-accent/25 text-accent shadow-goldGlow animate-pulse">
              <CalendarDays className="h-6 w-6" />
            </div>
            
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-neutral-light tracking-tight flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-accent/80" />
              Experience Royal Dining
              <Sparkles className="h-5 w-5 text-accent/80" />
            </h2>
            
            <p className="text-sm sm:text-base text-neutral-light/75 leading-relaxed font-body">
              Indulge in royal Awadhi spices, clay-tandoor charred malai broccoli, and tableside charcoal-smoked signatures. Secure your preferred dining area (Alfresco Courtyard or Premium Dining Room) for an unforgettable culinary journey.
            </p>

            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-sm uppercase tracking-widest transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-goldGlow border-b border-accent-dark/30 active:scale-95"
              >
                Reserve a Table
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
