import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock, Users, MapPin, Sparkles, ArrowLeft, Loader, CheckCircle } from 'lucide-react'
import { bookTable, clearCurrentBooking } from './bookingSlice'

export default function BookingPage() {
  const dispatch = useDispatch()
  const { currentBooking, isLoading } = useSelector((state) => state.booking)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('7:30 PM')
  const [area, setArea] = useState('Dining Room (Premium)')
  const [occasion, setOccasion] = useState('None')
  const [error, setError] = useState('')

  // Set default date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    setDate(today)
  }, [])

  const handleGuestsIncrement = () => {
    if (guests < 10) setGuests(guests + 1)
  }

  const handleGuestsDecrement = () => {
    if (guests > 1) setGuests(guests - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name || !email || !phone || !date) {
      setError('Please fill in all required fields.')
      return
    }

    dispatch(
      bookTable({
        name,
        email,
        phone,
        guests,
        date,
        time,
        area,
        occasion
      })
    )
  }

  const handleReset = () => {
    dispatch(clearCurrentBooking())
    setName('')
    setEmail('')
    setPhone('')
    setGuests(2)
    setArea('Dining Room (Premium)')
    setOccasion('None')
  }

  const timeSlots = ['6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']
  const seatingAreas = [
    'Dining Room (Premium)',
    'Garden Courtyard (Alfresco)',
    'Chef\'s Counter (Interactive)'
  ]
  const occasions = ['None', 'Birthday', 'Anniversary', 'Date Night', 'Business']

  return (
    <div className="bg-neutral-dark min-h-[90vh] pb-20 pt-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          onClick={() => dispatch(clearCurrentBooking())}
          className="inline-flex items-center gap-2 text-sm text-neutral-light/50 hover:text-accent mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Menu
        </Link>

        {currentBooking ? (
          /* Confirmation Ticket Card */
          <div className="bg-neutral-card border border-neutral-border rounded-premium shadow-premium p-6 sm:p-8 text-center max-w-xl mx-auto animate-fadeIn">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-full text-green-400">
                <CheckCircle className="h-10 w-10 animate-bounce" />
              </div>
            </div>
            
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-neutral-light mb-1">
              Table Reserved
            </h1>
            <p className="text-xs text-accent font-mono tracking-widest uppercase mb-6">
              Confirmation ID: {currentBooking.id}
            </p>

            {/* Ticket details */}
            <div className="bg-[#121214] border border-neutral-border/50 rounded-2xl p-5 text-left mb-6 space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-neutral-border/20 pb-2">
                <span className="text-neutral-light/40">Guest</span>
                <span className="text-neutral-light font-bold">{currentBooking.name}</span>
              </div>
              <div className="flex justify-between border-b border-neutral-border/20 pb-2">
                <span className="text-neutral-light/40">Guests count</span>
                <span className="text-neutral-light font-bold flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-accent" /> {currentBooking.guests} People
                </span>
              </div>
              <div className="flex justify-between border-b border-neutral-border/20 pb-2">
                <span className="text-neutral-light/40">Date</span>
                <span className="text-neutral-light font-bold flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-accent" /> {currentBooking.date}
                </span>
              </div>
              <div className="flex justify-between border-b border-neutral-border/20 pb-2">
                <span className="text-neutral-light/40">Time Slot</span>
                <span className="text-neutral-light font-bold flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent" /> {currentBooking.time}
                </span>
              </div>
              <div className="flex justify-between border-b border-neutral-border/20 pb-2">
                <span className="text-neutral-light/40">Seating Area</span>
                <span className="text-neutral-light font-bold flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-accent" /> {currentBooking.area}
                </span>
              </div>
              {currentBooking.occasion !== 'None' && (
                <div className="flex justify-between pb-1">
                  <span className="text-neutral-light/40">Occasion</span>
                  <span className="text-accent font-bold flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> {currentBooking.occasion}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs sm:text-sm text-neutral-light/60 font-body mb-8 max-w-sm mx-auto leading-relaxed">
              We look forward to hosting you! A confirmation SMS and email containing your digital table pass have been sent.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleReset}
                className="px-6 py-3 border border-neutral-border rounded-full hover:border-accent hover:text-accent font-bold text-xs uppercase tracking-wider transition-all duration-200"
              >
                Book Another Table
              </button>
              <Link
                to="/"
                className="px-6 py-3 bg-accent hover:bg-accent-light text-primary border-b border-accent-dark/30 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300"
              >
                Back To Menu
              </Link>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <div className="bg-neutral-card border border-neutral-border rounded-premium shadow-premium p-6 sm:p-8">
            <div className="mb-6">
              <span className="text-[10px] sm:text-xs font-bold text-accent uppercase tracking-widest block mb-1">
                Luxury Dining
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl font-bold text-neutral-light">
                Reserve A Table
              </h1>
              <p className="text-xs sm:text-sm text-neutral-light/50 font-body mt-1">
                Indulge in royal Awadhi spices. Book your preferred seating area below.
              </p>
            </div>

            {error && (
              <div className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg mb-6" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-1">
                  <label htmlFor="book-name" className="text-xs font-semibold text-neutral-light/70 block">
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    placeholder="e.g. Satyam Pandey"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label htmlFor="book-email" className="text-xs font-semibold text-neutral-light/70 block">
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="book-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1">
                  <label htmlFor="book-phone" className="text-xs font-semibold text-neutral-light/70 block">
                    Phone Number <span className="text-accent">*</span>
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light placeholder-neutral-light/20 outline-none transition-all"
                  />
                </div>

                {/* Guest Stepper */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-light/70 block">
                    Number of Guests <span className="text-accent">*</span>
                  </label>
                  <div className="flex items-center justify-between bg-neutral-dark border border-neutral-border rounded-xl p-1 px-3 py-1.5">
                    <button
                      type="button"
                      onClick={handleGuestsDecrement}
                      disabled={isLoading}
                      className="w-8 h-8 rounded-full bg-neutral-border/40 hover:bg-neutral-border text-neutral-light hover:text-accent flex items-center justify-center transition-all disabled:opacity-30"
                    >
                      -
                    </button>
                    <span className="font-bold text-sm text-neutral-light">{guests} People</span>
                    <button
                      type="button"
                      onClick={handleGuestsIncrement}
                      disabled={isLoading}
                      className="w-8 h-8 rounded-full bg-neutral-border/40 hover:bg-neutral-border text-neutral-light hover:text-accent flex items-center justify-center transition-all disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Date Picker */}
                <div className="space-y-1">
                  <label htmlFor="book-date" className="text-xs font-semibold text-neutral-light/70 block">
                    Date <span className="text-accent">*</span>
                  </label>
                  <input
                    id="book-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light outline-none transition-all"
                  />
                </div>

                {/* Time Slots Selector */}
                <div className="space-y-1">
                  <label htmlFor="book-time" className="text-xs font-semibold text-neutral-light/70 block">
                    Preferred Time Slot <span className="text-accent">*</span>
                  </label>
                  <select
                    id="book-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light outline-none transition-all appearance-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Seating Area */}
                <div className="space-y-1">
                  <label htmlFor="book-area" className="text-xs font-semibold text-neutral-light/70 block">
                    Seating Preference
                  </label>
                  <select
                    id="book-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light outline-none transition-all"
                  >
                    {seatingAreas.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Occasion */}
                <div className="space-y-1">
                  <label htmlFor="book-occasion" className="text-xs font-semibold text-neutral-light/70 block">
                    Special Occasion
                  </label>
                  <select
                    id="book-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    disabled={isLoading}
                    className="w-full bg-neutral-dark border border-neutral-border hover:border-accent/30 focus:border-accent text-sm rounded-xl px-4 py-3 text-neutral-light outline-none transition-all"
                  >
                    {occasions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-4 rounded-full bg-accent hover:bg-accent-light text-primary font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-goldGlow border-b border-accent-dark/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    Securing Table...
                  </>
                ) : (
                  'Complete Booking'
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
