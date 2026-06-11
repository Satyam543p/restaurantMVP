import { useSelector, useDispatch } from 'react-redux'
import { setFilter } from './menuSlice'

export default function DietaryFilter() {
  const dispatch = useDispatch()
  const activeFilter = useSelector((state) => state.menu.activeFilter)

  const filters = [
    { id: 'all', label: 'All Dishes', icon: null },
    { 
      id: 'veg', 
      label: 'Veg', 
      icon: (
        <span className="inline-flex items-center justify-center border border-green-600 p-0.5 h-3.5 w-3.5 rounded-sm mr-1.5 flex-shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-green-600"></span>
        </span>
      )
    },
    { 
      id: 'non-veg', 
      label: 'Non-Veg', 
      icon: (
        <span className="inline-flex items-center justify-center border border-red-600 p-0.5 h-3.5 w-3.5 rounded-sm mr-1.5 flex-shrink-0">
          <span className="h-0 w-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-red-600"></span>
        </span>
      )
    }
  ]

  return (
    <div className="flex justify-center my-6">
      <div className="inline-flex p-1 bg-neutral-card rounded-full border border-neutral-border shadow-inner">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id
          return (
            <button
              key={filter.id}
              onClick={() => dispatch(setFilter(filter.id))}
              className={`flex items-center px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-primary-light/50 text-accent shadow-md border-b border-accent/20'
                  : 'text-neutral-light/70 hover:text-neutral-light hover:bg-neutral-dark/40'
              }`}
            >
              {filter.icon}
              {filter.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
