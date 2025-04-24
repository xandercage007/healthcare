import React, { useEffect, useState } from "react";
import ConditionsCard from "../../components/Conditions/ConditionsCard";
import ConditionItem from "../../components/Conditions/ConditionItem";
import { Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BloodtypeOutlined,
  DragHandleOutlined,
  Favorite,
  MedicalInformationOutlined,
  MedicationLiquidOutlined,
  MedicationOutlined,
  MonitorHeartOutlined,
  ReportOffOutlined,
} from "@mui/icons-material";
import { Scale } from "chart.js";
import { Monitor, Report } from "@mui/icons-material";
import {
  TextField,
  Box,
  Divider,
  List,
  ListItem,
  InputAdornment,
} from "@mui/material";
import ProfileItem from "../../components/Profile/ProfileItem";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import { useGetUserInfoFetchMutation } from "../profile/endpoints";
import { logOutAction, setProfileInfoAction } from "../../slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment/moment";
import {
  DatePicker,
  LocalizationProvider,
  TimePicker,
} from "@mui/x-date-pickers/";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";
import zIndex from "@mui/material/styles/zIndex";
import BloodPressure from "../../components/HealthPressure/BloodPressure";
import BloodGlucose from "../../components/HealthPressure/BloodGlucose";
import BloodOxygen from "../../components/HealthPressure/BloodOxygen";
import HeartRate from "../../components/HealthPressure/HeartRate";
import WeightRecord from "../../components/HealthPressure/WeightRecord";
import Height from "../../components/HealthPressure/Height";
import Cholestrol from "../../components/HealthPressure/Cholestrol";
import DrugHistory from "../../components/HealthPressure/DrugHistory";
import ChdRecord from "../../components/HealthPressure/ChdRecord";
import DiseasesRecord from "../../components/HealthPressure/DiseasesRecord";
export default function HeartConditions() {
  const location = useLocation();
  const { t } = useTranslation();
  const [allData, setAllData] = useState([]);
  const { image, title, data } = location.state;
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const profileItmes = [
    {
      id: "blood",
      title: t("Health.Blood"),
      icon: <BloodtypeOutlined />,
      color: "#EA2027",
    },
    {
      id: "heart",
      title: t("Health.HeartRate"),
      icon: <Favorite />,
      color: "#EA2027",
    },
    {
      id: "oxygen",
      title: t("Health.Oxygen"),
      icon: <MonitorHeartOutlined />,
      color: "#1289A7",
    },
    {
      id: "glucose",
      title: t("Health.Glucose"),
      icon: <MedicalInformationOutlined />,
      color: "#1289A7",
    },

    {
      id: "weight",
      title: t("Health.Weight"),
      icon: <Scale />,
      color: "#1289A7",
    },
    {
      id: "height",
      title: t("Health.Height"),
      icon: <MedicationLiquidOutlined />,
      color: "#1289A7",
    },
    {
      id: "cholestrol",
      title: t("Health.Cholestrol"),
      icon: <MedicationOutlined />,
      color: "#1289A7",
    },
    {
      id: "drughistory",
      title: t("Health.DrugHistory"),
      icon: <DragHandleOutlined />,
      color: "#1289A7",
    },
    // {
    //   id: "chd",
    //   title: t("Health.Chd"),
    //   icon: <Report />,
    //   color: "#1289A7",
    // },
    {
      id: "diseases",
      title: t("Health.Diseases"),
      icon: <ReportOffOutlined />,
      color: "#1289A7",
    },
  ];
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="px-3 pt-16 flex flex-col justify-center gap-2">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{selectedItem?.title}</h2>
          <div className="w-full mt-2 text-gray-600 max-h-[500px] overflow-auto">
            {selectedItem === "blood" && <BloodPressure setOpen={setOpen} />}
            {selectedItem === "glucose" && <BloodGlucose setOpen={setOpen} />}
            {selectedItem === "oxygen" && <BloodOxygen setOpen={setOpen} />}
            {selectedItem === "heart" && <HeartRate setOpen={setOpen} />}
            {selectedItem === "weight" && <WeightRecord setOpen={setOpen} />}
            {selectedItem === "height" && <Height setOpen={setOpen} />}
            {selectedItem === "cholestrol" && <Cholestrol setOpen={setOpen} />}
            {selectedItem === "drughistory" && (
              <DrugHistory setOpen={setOpen} />
            )}
            {/* {selectedItem?.id === "chd" && <ChdRecord />} */}
            {selectedItem === "diseases" && (
              <DiseasesRecord setOpen={setOpen} />
            )}
          </div>
        </SheetContent>
      </Sheet>
      <ConditionItem image={image} title={title} data={[]} />
      <Typography textAlign={"center"}>{t("Profile.Condition")}</Typography>
      <ConditionsCard
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        setOpenSheet={setOpen}
        data={data.bloodPressure}
        title={t("Health.Blood")}
        icon={<BloodtypeOutlined />}
        chart="blood"
      />
      <ConditionsCard
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        setOpenSheet={setOpen}
        data={data.bloodOxygen}
        title={t("Health.Oxygen")}
        icon={<BloodtypeOutlined />}
        chart="oxygen"
      />
      <ConditionsCard
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        setOpenSheet={setOpen}
        data={data.bloodSugar}
        title={t("Health.Glucose")}
        icon={<BloodtypeOutlined />}
        chart="glucose"
      />
      <ConditionsCard
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        setOpenSheet={setOpen}
        data={data.heartRate}
        title={t("Health.HeartRate")}
        icon={<BloodtypeOutlined />}
        chart="heart"
      />
      <ConditionsCard
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        setOpenSheet={setOpen}
        data={data.cholestrol}
        title={t("Health.Cholestrol")}
        icon={<BloodtypeOutlined />}
        chart="cholestrol"
      />
      {/* <ConditionsCard
        data={data.bmi}
        title={t("Health.Bmi")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.weight}
        title={t("Health.Weight")}
        icon={<BloodtypeOutlined />}
      />  */}
    </div>
  );
}
