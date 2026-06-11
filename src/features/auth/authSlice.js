import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const authenticateUser = createAsyncThunk(
  'auth/authenticateUser',
  async (credentials, { rejectWithValue }) => {
    try {
      // Simulate network request with a 1s delay
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return {
        name: credentials.name || credentials.email.split('@')[0] || 'Guest Chef',
        email: credentials.email
      }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const initialState = {
  isAuthenticated: false,
  user: null, // { name, email }
  isLoading: false,
  modalOpen: false,
  pendingAction: null // e.g. 'checkout'
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    openAuthModal: (state) => {
      state.modalOpen = true
    },
    closeAuthModal: (state) => {
      state.modalOpen = false
    },
    setPendingAction: (state, action) => {
      state.pendingAction = action.payload
    },
    logoutUser: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.pendingAction = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(authenticateUser.pending, (state) => {
        state.isLoading = true
      })
      .addCase(authenticateUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isAuthenticated = true
        state.user = action.payload
        state.modalOpen = false
      })
      .addCase(authenticateUser.rejected, (state) => {
        state.isLoading = false
      })
  }
})

export const { openAuthModal, closeAuthModal, setPendingAction, logoutUser } = authSlice.actions
export default authSlice.reducer
