import { baseApi } from "../../slices/baseApi";

const profileEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserInfo: builder.query({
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
  }),
});

export const { useGetUserInfoQuery, useGetUserInfoFetchMutation } =
  profileEndpoints;
