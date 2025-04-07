import { baseApi } from "../../slices/baseApi";

const aiChatEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createChat: builder.mutation({
      query({ ...body }) {
        return {
          url: "/ai-chats/api/v2/ai-chats/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getAllChats: builder.mutation({
      query({ id }) {
        return {
          url: `/ai-chats/api/v2/ai-chats/${id}/`,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
  }),
});
export const { useCreateChatMutation, useGetAllChatsMutation } =
  aiChatEndpoints;
