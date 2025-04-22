import { baseApi } from "../../slices/baseApi";

const pressursEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createBloodPressure: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/blood-pressure/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createBloodSugar: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/blood-sugar/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createHeartRate: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/heart-rate/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createWeight: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/weight/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createBloodOxygen: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/blood-oxygen/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createBmi: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/bmi/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createCholestrol: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/v1/health-metrics/blood-cholesterol/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createDrugHistory: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/drug-history/create/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createCHD: builder.mutation({
      query(body) {
        return {
          url: "/heart-predictions/api/v3/chd-algorithm/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createDisases: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/diseases-history/create/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    createHeight: builder.mutation({
      query(body) {
        return {
          url: "/checkups/api/health-metrics/height/",
          method: "POST",
          data: body,
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getHeight: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/height/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
  }),
});
export const {
  useCreateBloodOxygenMutation,
  useCreateBloodPressureMutation,
  useCreateBloodSugarMutation,
  useCreateHeartRateMutation,
  useCreateWeightMutation,
  useCreateBmiMutation,
  useCreateCholestrolMutation,
  useCreateDrugHistoryMutation,
  useCreateCHDMutation,
  useCreateDisasesMutation,
  useCreateHeightMutation,
  useGetHeightMutation,
} = pressursEndpoints;
