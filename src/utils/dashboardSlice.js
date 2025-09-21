import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  darkMode: false,
  leftMenuToggle: false,
  notificationToggle: false,
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    toggleLeftMenu: (state) => {
      state.leftMenuToggle = !state.leftMenuToggle;
    },
    toggleNotification: (state) => {
      state.notificationToggle = !state.notificationToggle;
    },
  }
})

export const { toggleDarkMode, toggleLeftMenu, toggleNotification } = dashboardSlice.actions
export default dashboardSlice.reducer
