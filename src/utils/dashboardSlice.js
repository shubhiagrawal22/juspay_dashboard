import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  customers: 3781,
  orders: 1219,
  revenue: 695,
  growth: 30.1,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setCustomers(state, action){
      state.customers = action.payload
    },
    // add other reducers
  }
})

export const { setCustomers } = dashboardSlice.actions
export default dashboardSlice.reducer
