import { baseApi } from "../../slices/baseApi";

const homeEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBloodPressure: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/blood-pressure/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getBloodOxygen: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/blood-oxygen/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getBloodSugar: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/blood-sugar/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getHeartRate: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/heart-rate/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getBmi: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/bmi/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getWeight: builder.mutation({
      query() {
        return {
          url: "/checkups/api/health-metrics/weight/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getCholestrol: builder.mutation({
      query() {
        return {
          url: "/checkups/api/v1/health-metrics/blood-cholesterol/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getDrugHistory: builder.mutation({
      query() {
        return {
          url: "/checkups/api/drug-history/",
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        };
      },
    }),
    getCheckUp: builder.mutation({
      query() {
        return {
          url: "/heart-predictions/api/v1/chd-calculate/",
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
  useGetBloodPressureMutation,
  useGetBloodOxygenMutation,
  useGetBloodSugarMutation,
  useGetBmiMutation,
  useGetCholestrolMutation,
  useGetHeartRateMutation,
  useGetWeightMutation,
  useGetDrugHistoryMutation,
  useGetCheckUpMutation,
} = homeEndpoints;
