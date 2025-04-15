import { baseApi } from "../../slices/baseApi";

const profileEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserInfo: builder.mutation({
      query() {
        return {
          url: "/accounts/api/user/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getUserInfoFetch: builder.mutation({
      query() {
        return {
          url: "/accounts/api/profile/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    changePassword: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/change-password/",
          method: "PATCH",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    updateProfile: builder.mutation({
      query({ ...body }) {
        return {
          url: "/accounts/api/profile/",
          method: "PUT",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
  }),
});

export const {
  useGetUserInfoFetchMutation,
  useChangePasswordMutation,
  useUpdateProfileMutation,
  useGetUserInfoMutation,
} = profileEndpoints;
