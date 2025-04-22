import {
  configureStore,
  isAsyncThunkAction,
  isPending,
  isRejectedWithValue,
} from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import profileSlice from "./profileSlice";
import { toast } from "react-toastify";
import appSlice, { backDropAction } from "./slice";
import { baseApi } from "./baseApi";
import generalSlice from "./generalSlice";

const authMiddleware = (api) => (next) => (action) => {
  if (isRejectedWithValue(action)) {
    if (action.payload.status === 401) {
    } else if (
      action.meta.arg.endpointName !== "getDrugHistory" &&
      action.meta.arg.endpointName !== "getCheckUp" &&
      action.meta.arg.endpointName !== "getUserInfoFetch" &&
      action.meta.arg.endpointName !== "checkToken" &&
      action.meta.arg.endpointName !== "getBmi"
    ) {
      toast.error(
        `${action.payload.status} | ${
          ((Array.isArray(action.payload.data) ||
            typeof action.payload.data === "object") &&
            Object.values(action.payload.data)) ||
          action.payload.data
        }`
      );
    }
  }
  if (isAsyncThunkAction(action)) {
    // @ts-ignore

    if (action.meta.arg.endpointName !== "createChat")
      api.dispatch(backDropAction(isPending(action)));
  }
  return next(action);
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileSlice,
    general: generalSlice,
    app: appSlice,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
      .concat(baseApi.middleware)
      .concat(authMiddleware),
});
export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
