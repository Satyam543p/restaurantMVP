import { createSlice } from '@reduxjs/toolkit'
import { menuData } from '../../data/menuData'

const initialState = {
  items: menuData,
  activeFilter: 'all', // 'all' | 'veg' | 'non-veg'
  activeCategory: 'All' // 'All' | category name
}

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.activeFilter = action.payload
    },
    setCategory: (state, action) => {
      state.activeCategory = action.payload
    }
  }
})

export const { setFilter, setCategory } = menuSlice.actions
export default menuSlice.reducer
