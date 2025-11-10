import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentProfile: null,
  profiles: [],
}

const profilesSlice = createSlice({
  name: 'profiles',
  initialState,
  reducers: {
    setCurrentProfile: (state, action) => {
      state.currentProfile = action.payload
    },
    setProfiles: (state, action) => {
      state.profiles = action.payload
    }
  },
})

export const { setCurrentProfile, setProfiles} = profilesSlice.actions

export const selectProfiles = (state) => state.profiles.profiles
export const selectCurrentProfile = (state) => state.profiles.currentProfile

export default profilesSlice.reducer
