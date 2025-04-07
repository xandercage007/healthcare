import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoading: false,
  nurseCall: false,
};

export const generalSlice = createSlice({
  name: "general",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setNurseCall: (state, action) => {
      state.nurseCall = action.payload;
    },
  },
});
export const { setLoading, setNurseCall } = generalSlice.actions;
export default generalSlice.reducer;
