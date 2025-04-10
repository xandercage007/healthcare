import { baseApi } from "../../slices/baseApi";

const authEdnpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query({ username, password }) {
        return {
          url: "/accounts/api/login/",
          method: "POST",
          data: { username, password },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
    }),
    signUp: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/user-initial-data/",
          method: "POST",
          data: body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
    }),
    checkToken: builder.mutation({
      query({ refresh }) {
        return {
          url: "/accounts/api/login/refresh/",
          method: "POST",
          data: { refresh },
        };
      },
    }),
    sendOtp: builder.mutation({
      query({ username, email_or_phone }) {
        return {
          url: "/accounts/api/user-exists/",
          method: "POST",
          data: { username, email_or_phone },
        };
      },
    }),
    verifyOtp: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/user/verify-otp/",
          method: "POST",
          data: body,
        };
      },
    }),
    initUser: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/user-initial-data/",
          method: "POST",
          data: body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
    }),
    forgotPassword: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/forget-password/",
          method: "POST",
          data: body,
        };
      },
    }),
    resetPassword: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/reset-password/",
          method: "POST",
          data: body,
        };
      },
    }),
  }),
});
export const {
  useSignUpMutation,
  useLoginMutation,
  useCheckTokenMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useInitUserMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authEdnpoints;
