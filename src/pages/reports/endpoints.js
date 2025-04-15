import { baseApi } from "../../slices/baseApi";

const reportEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMessages: builder.mutation({
      query() {
        return {
          url: "/communications/api/user-messages/",
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
    }),
    readMessage: builder.mutation({
      query({ id, is_read }) {
        return {
          url: `/communications/api/user-messages/${id}/`,
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          data: { is_read },
        };
      },
    }),
  }),
});
export const { useGetMessagesMutation, useReadMessageMutation } =
  reportEndpoints;
