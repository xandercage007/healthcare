import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    authorized:true,
};

export const authSlice = createSlice({
  name:"auth",
  initialState,
  reducers:{}
});
export default authSlice.reducer