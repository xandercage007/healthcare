import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: {
    gender: "",
    birthdate: "",
    first_name: "",
    last_name: "",
    zip_code: "",
    address: "",
    contracting_party_center_id: 0,
    education: "",
  },
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    // setProfileInfo: (state, { payload }) => {
    //   state = { ...state, ...payload };
    // },
  },
});

export default profileSlice.reducer;
