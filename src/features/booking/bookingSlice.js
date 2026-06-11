import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const bookTable = createAsyncThunk(
  'booking/bookTable',
  async (bookingData, { rejectWithValue }) => {
    try {
      // Simulate network request delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return {
        id: `TBL-${Date.now().toString().slice(-6)}`,
        status: 'Confirmed',
        ...bookingData
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  currentBooking: null, // { id, name, email, phone, guests, date, time, area, occasion, status }
  isLoading: false,
  bookings: []
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    clearCurrentBooking: (state) => {
      state.currentBooking = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(bookTable.pending, (state) => {
        state.isLoading = true
      })
      .addCase(bookTable.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentBooking = action.payload
        state.bookings.push(action.payload)
      })
      .addCase(bookTable.rejected, (state) => {
        state.isLoading = false
      })
  }
})

export const { clearCurrentBooking } = bookingSlice.actions
export default bookingSlice.reducer
