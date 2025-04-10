import {
  BloodtypeOutlined,
  DragHandleOutlined,
  Favorite,
  MedicalInformationOutlined,
  MedicationLiquidOutlined,
  MedicationOutlined,
  Monitor,
  MonitorHeartOutlined,
  Report,
  ReportOffOutlined,
  Scale,
} from "@mui/icons-material";
import {
  TextField,
  Box,
  Divider,
  List,
  ListItem,
  Typography,
  InputAdornment,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ProfileItem from "../../components/Profile/ProfileItem";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import {
  useGetUserInfoFetchMutation,
  useGetUserInfoQuery,
} from "../profile/endpoints";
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
import Bmi from "../../components/HealthPressure/Bmi";
import Cholestrol from "../../components/HealthPressure/Cholestrol";
import DrugHistory from "../../components/HealthPressure/DrugHistory";
import ChdRecord from "../../components/HealthPressure/ChdRecord";
import DiseasesRecord from "../../components/HealthPressure/DiseasesRecord";

export default function Menu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [getUser] = useGetUserInfoFetchMutation();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.auth);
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
      id: "bmi",
      title: t("Health.Bmi"),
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
  // useEffect(() => {
  //   getUser().then((res) => {
  //     dispatch(setProfileInfoAction(res.data.data));
  //   });
  // }, []);
  const handleOpen = (item) => {
    setSelectedItem(item);

    setOpen(true);
  };
  return (
    <div className="pb-2">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{selectedItem?.title}</h2>
          <div className="w-full mt-2 text-gray-600 max-h-[500px] overflow-auto">
            {selectedItem?.id === "blood" && <BloodPressure />}
            {selectedItem?.id === "glucose" && <BloodGlucose />}
            {selectedItem?.id === "oxygen" && <BloodOxygen />}
            {selectedItem?.id === "heart" && <HeartRate />}
            {selectedItem?.id === "weight" && <WeightRecord />}
            {selectedItem?.id === "bmi" && <Bmi />}
            {selectedItem?.id === "cholestrol" && <Cholestrol />}
            {selectedItem?.id === "drughistory" && <DrugHistory />}
            {/* {selectedItem?.id === "chd" && <ChdRecord />} */}
            {selectedItem?.id === "diseases" && <DiseasesRecord />}
          </div>
        </SheetContent>
      </Sheet>
      <div className="mb-2 bg-[var(--primary-color)] w-full h-40 rounded-b-[3rem] px-3 flex justify-center gap-2 flex-col pt-[5rem]">
        <Box pt={0}>
          <Typography
            fontSize={"1.5rem"}
            textAlign={"center"}
            color="var(--color-white)"
          >
            Record your conditions
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        ></Box>
      </div>
      <Box className="flex flex-col gap-2 px-2 items-center">
        {profileItmes.map((item, index) => (
          <ProfileItem
            key={index}
            title={item.title}
            icon={item.icon}
            color={item.color}
            onClick={(e) => handleOpen(item)}
          />
        ))}
      </Box>
    </div>
  );
}
