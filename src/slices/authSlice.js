import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  authorized: false,
  otpSend: false,
  code: "",
  username: "",
  password: "",
  email_or_phone: "",
  token_type: "register",
  profile: {
    emergency_number: "",
    gender: "",
    birthdate: "",
    first_name: "",
    last_name: "",
    zip_code: "",
    address: "",
    contracting_party_center_id: 1,
    education: "",
    get_full_name: "",
    email: "",
    username: "",
    father_name: "",
    country: "",
    city: "",
    state: "",
    marital_status: "",
    Employment_statue: "",
  },
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoginInfoAction: (state, action) => {
      state.username = action.payload.username;
      state.password = action.payload.password;
      state.email_or_phone = action.payload.email_or_phone;
    },
    setSignUpInfoAction: (state, { payload }) => {
      state.email_or_phone = payload.email_or_phone;
      state.username = payload.username;
      state.password = payload.password;
    },
    isAuthAction: (state, action) => {
      state.authorized = action.payload;
    },
    logOutAction: (state, action) => {
      state.authorized = false;
      localStorage.clear();
      location.replace("/login");
    },
    setOtpAction: (state, action) => {
      state.otpSend = true;
      state.code = action.payload;
    },
    setProfileInfoAction: (state, { payload }) => {
      state.profile = { ...state.profile, ...payload };
    },
  },
});
export const {
  loginAction,
  isAuthAction,
  logOutAction,
  setOtpAction,
  setLoginInfoAction,
  setProfileInfoAction,
  setSignUpInfoAction,
} = authSlice.actions;
export default authSlice.reducer;
