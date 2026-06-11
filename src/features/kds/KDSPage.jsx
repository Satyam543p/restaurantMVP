import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { LayoutGrid, ArrowRight, ShieldAlert } from 'lucide-react'
import KDSOrderCard from './KDSOrderCard'

export default function KDSPage() {
  const orderHistory = useSelector((state) => state.order.orderHistory)

  const receivedOrders = orderHistory.filter((o) => o.status === 'Order Received')
  const cookingOrders = orderHistory.filter((o) => o.status === 'Chef is Cooking')
  const readyOrders = orderHistory.filter((o) => o.status === 'Ready to Serve')

  return (
    <div className="bg-[#09090b] min-h-screen text-white font-mono p-4 sm:p-6 flex flex-col">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-[#18181b] pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-red-600/10 border border-red-500/20 p-2 rounded text-red-500">
            <LayoutGrid className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-white">
              KITCHEN DISPLAY TERMINAL
            </h1>
            <p className="text-xs text-[#a0a0ab] uppercase tracking-wide">
              Live Cooking Queue • Single Session Sync
            </p>
          </div>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 border border-[#27272a] hover:bg-[#18181b] text-sm text-[#e4e4e7] transition-colors"
        >
          <span>STOREFRONT</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {orderHistory.length === 0 ? (
        <div className="flex-grow flex flex-col items-center justify-center border-2 border-dashed border-[#18181b] rounded py-20 text-center">
          <ShieldAlert className="h-12 w-12 text-[#3f3f46] mb-4" />
          <h2 className="text-lg font-bold text-[#e4e4e7] tracking-wider mb-1">
            NO ACTIVE ORDERS
          </h2>
          <p className="text-xs text-[#71717a] max-w-[280px] leading-relaxed">
            Place an order from the client menu to populate the live kitchen queue.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
          <div className="flex flex-col bg-[#0c0c0e] border border-[#18181b] rounded-t min-h-[500px]">
            <div className="p-4 bg-[#0a2f4c]/10 border-b-4 border-blue-500 flex justify-between items-center">
              <span className="font-bold text-sm tracking-widest text-blue-400">
                1. RECEIVED
              </span>
              <span className="bg-blue-950/40 text-blue-400 border border-blue-800 text-xs px-2.5 py-0.5 font-bold">
                {receivedOrders.length}
              </span>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto flex-grow max-h-[70vh]">
              {receivedOrders.map((order) => (
                <KDSOrderCard key={order.id} order={order} />
              ))}
              {receivedOrders.length === 0 && (
                <div className="text-center text-xs text-[#3f3f46] py-10">
                  COLUMN EMPTY
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col bg-[#0c0c0e] border border-[#18181b] rounded-t min-h-[500px]">
            <div className="p-4 bg-[#78350f]/10 border-b-4 border-amber-500 flex justify-between items-center">
              <span className="font-bold text-sm tracking-widest text-amber-400">
                2. COOKING
              </span>
              <span className="bg-amber-950/40 text-amber-400 border border-amber-850 text-xs px-2.5 py-0.5 font-bold">
                {cookingOrders.length}
              </span>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto flex-grow max-h-[70vh]">
              {cookingOrders.map((order) => (
                <KDSOrderCard key={order.id} order={order} />
              ))}
              {cookingOrders.length === 0 && (
                <div className="text-center text-xs text-[#3f3f46] py-10">
                  COLUMN EMPTY
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col bg-[#0c0c0e] border border-[#18181b] rounded-t min-h-[500px]">
            <div className="p-4 bg-[#064e3b]/10 border-b-4 border-green-500 flex justify-between items-center">
              <span className="font-bold text-sm tracking-widest text-green-400">
                3. READY
              </span>
              <span className="bg-green-950/40 text-green-400 border border-green-800 text-xs px-2.5 py-0.5 font-bold">
                {readyOrders.length}
              </span>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto flex-grow max-h-[70vh]">
              {readyOrders.map((order) => (
                <KDSOrderCard key={order.id} order={order} />
              ))}
              {readyOrders.length === 0 && (
                <div className="text-center text-xs text-[#3f3f46] py-10">
                  COLUMN EMPTY
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
