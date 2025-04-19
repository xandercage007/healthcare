import { Box } from '@mui/material'
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "../../components/Home/Header";
import Items from "../../components/Home/Items";
import { useSelector } from "react-redux";
import {
  useGetBloodOxygenMutation,
  useGetBloodPressureMutation,
  useGetBloodSugarMutation,
  useGetBmiMutation,
  useGetCheckUpMutation,
  useGetCholestrolMutation,
  useGetDrugHistoryMutation,
  useGetHeartRateMutation,
  useGetWeightMutation,
} from "./endpoints";
import { toast } from "react-toastify";

export default function Home() {
  const { t } = useTranslation();
  const [getBloodPressure] = useGetBloodPressureMutation();
  const [getBloodOxygen] = useGetBloodOxygenMutation();
  const [getBloodSugar] = useGetBloodSugarMutation();
  const [getHeartRate] = useGetHeartRateMutation();
  const [getCholestrol] = useGetCholestrolMutation();
  const [getBmi] = useGetBmiMutation();
  const [getWeight] = useGetWeightMutation();
  const [getDrugHistory] = useGetDrugHistoryMutation();
  const [getCheckUp] = useGetCheckUpMutation();
  const [data, setData] = useState({
    bloodPressure: [],
    bloodSugar: [],
    bloodOxygen: [],
    cholestrol: [],
    heartRate: [],
    weight: [],
    bmi: [],
    drugHistory: [],
    CHD: {},
  });
  useEffect(() => {
    getBloodPressure().then((res) =>
      setData((prev) => ({ ...prev, bloodPressure: res.data?.data }))
    );
    getBloodOxygen().then((res) =>
      setData((prev) => ({ ...prev, bloodOxygen: res.data?.data }))
    );
    getBloodSugar().then((res) =>
      setData((prev) => ({ ...prev, bloodSugar: res.data?.data }))
    );
    getCholestrol().then((res) =>
      setData((prev) => ({ ...prev, cholestrol: res.data?.data.results }))
    );
    getHeartRate().then((res) =>
      setData((prev) => ({ ...prev, heartRate: res.data?.data }))
    );
    getWeight().then((res) =>
      setData((prev) => ({ ...prev, weight: res.data?.data }))
    );

    getDrugHistory().then((res) =>
      setData((prev) => ({ ...prev, drugHistory: res.data?.data }))
    );
    getCheckUp()
      .then((res) => {
        if (res.data?.status === 200) {
          setData((prev) => ({ ...prev, CHD: res.data?.data }));
        }
      })
      .catch((res) => toast.error(res.data?.message));
  }, []);
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--color-white)",
      }}
    >
      <Header data={data.CHD} />
      <Items data={data} />
    </Box>
  );
}
