import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: {},
};

export const healthSlice = createSlice({
  name: "health",
  initialState,
  reducers: {
    setProfileInfo: (state, { payload }) => {
      state = { ...state, ...payload };
    },
  },
});

export default healthSlice.reducer;
