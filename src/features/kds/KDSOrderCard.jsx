import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Play, Check, Archive, Clock } from 'lucide-react'
import { advanceOrderStatus } from '../order/orderSlice'

export default function KDSOrderCard({ order }) {
  const dispatch = useDispatch()
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  useEffect(() => {
    const calculateElapsed = () => {
      const createdTime = new Date(order.createdAt).getTime()
      const diffMs = Date.now() - createdTime
      setElapsedSeconds(Math.max(0, Math.floor(diffMs / 1000)))
    }

    calculateElapsed()

    const timer = setInterval(calculateElapsed, 1000)

    return () => clearInterval(timer)
  }, [order.createdAt])

  const formatElapsed = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleAdvance = () => {
    dispatch(advanceOrderStatus(order.id))
  }

  const statusConfig = {
    'Order Received': {
      btnText: 'START COOKING',
      btnIcon: Play,
      btnClass: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-800',
      timeColor: 'text-blue-400'
    },
    'Chef is Cooking': {
      btnText: 'MARK AS READY',
      btnIcon: Check,
      btnClass: 'bg-amber-600 hover:bg-amber-700 text-black font-bold border-amber-800',
      timeColor: 'text-amber-400'
    },
    'Ready to Serve': {
      btnText: 'ARCHIVE ORDER',
      btnIcon: Archive,
      btnClass: 'bg-green-700 hover:bg-green-800 text-white border-green-950',
      timeColor: 'text-green-400 animate-pulse'
    }
  }

  const currentConf = statusConfig[order.status] || {
    btnText: 'COMPLETE',
    btnIcon: Check,
    btnClass: 'bg-neutral-700 text-white',
    timeColor: 'text-neutral-400'
  }

  const BtnIcon = currentConf.btnIcon

  return (
    <div className="bg-[#16161a] border border-[#2a2a30] rounded-none shadow-md p-5 flex flex-col justify-between h-[300px] text-white">
      <div>
        {/* Header */}
        <div className="flex justify-between items-start border-b border-[#2a2a30] pb-3 mb-3">
          <div>
            <span className="font-mono text-xs text-[#a0a0ab] uppercase block">Ticket</span>
            <span className="font-mono text-lg font-bold text-white tracking-wider">
              #{order.id.split('-')[1].substring(4)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sm font-mono font-bold">
            <Clock className={`h-4 w-4 ${currentConf.timeColor}`} />
            <span className={currentConf.timeColor}>{formatElapsed(elapsedSeconds)}</span>
          </div>
        </div>

        {/* Item List */}
        <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between items-center text-sm font-mono">
              <span className="text-[#e4e4e7] truncate max-w-[200px]">{item.name}</span>
              <span className="text-xl font-bold bg-[#27272a] px-2 py-0.5 rounded border border-[#3f3f46] text-white">
                {item.quantity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-3 border-t border-[#2a2a30] mt-auto">
        <button
          onClick={handleAdvance}
          className={`w-full py-3 flex items-center justify-center gap-2 border-b-4 font-mono font-bold text-xs uppercase tracking-wider transition-all duration-150 active:translate-y-0.5 active:border-b-0 ${currentConf.btnClass}`}
        >
          <BtnIcon className="h-4 w-4" />
          {currentConf.btnText}
        </button>
      </div>
    </div>
  )
}
