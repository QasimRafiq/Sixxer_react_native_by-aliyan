import { createSlice } from "@reduxjs/toolkit";

export interface homeState {
  userProfileData: {};
}

const initialState: homeState = {
  userProfileData: {},
};

export const dateSlice = createSlice({
  name: "home",
  initialState,
  reducers: {
    setUserProfileData: (state, action) => {
      state.userProfileData = action.payload;
    },
  },
});

export const { setUserProfileData } = dateSlice.actions;

export default dateSlice.reducer;
