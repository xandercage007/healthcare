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
import { useCreateBmiMutation } from "../../components/HealthPressure/endpoints";

export default function Menu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({
    measured_type: "gregorian",
    measured_at: null,
    value: null,
  });
  const [selectedItem, setSelectedItem] = useState(null);
  const [createBmi] = useCreateBmiMutation();
  const [getUser] = useGetUserInfoFetchMutation();
  const dispatch = useDispatch();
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
    if (
      localStorage.getItem("weight") &&
      localStorage.getItem("height") &&
      !localStorage.getItem("bmi")
    ) {
      const height = localStorage.getItem("height");
      const weight = localStorage.getItem("weight");
      const calcBmi = weight / (height * height);
      createBmi([
        {
          measured_type: "gregorian",
          measured_at: moment().format("YYYY-MM-DD"),
          value: calcBmi.toFixed(2),
        },
      ]);
    }
  }, []);
  const handleOpen = (item) => {
    setSelectedItem(item);

    setOpen(true);
  };
  return (
    <div className="pb-2 w-full">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{selectedItem?.title}</h2>
          <div className="w-full mt-2 text-gray-600 max-h-[500px] overflow-auto">
            {selectedItem?.id === "blood" && (
              <BloodPressure setOpen={setOpen} />
            )}
            {selectedItem?.id === "glucose" && (
              <BloodGlucose setOpen={setOpen} />
            )}
            {selectedItem?.id === "oxygen" && <BloodOxygen setOpen={setOpen} />}
            {selectedItem?.id === "heart" && <HeartRate setOpen={setOpen} />}
            {selectedItem?.id === "weight" && (
              <WeightRecord setOpen={setOpen} />
            )}
            {selectedItem?.id === "height" && <Height setOpen={setOpen} />}
            {selectedItem?.id === "cholestrol" && (
              <Cholestrol setOpen={setOpen} />
            )}
            {selectedItem?.id === "drughistory" && (
              <DrugHistory setOpen={setOpen} />
            )}
            {/* {selectedItem?.id === "chd" && <ChdRecord />} */}
            {selectedItem?.id === "diseases" && (
              <DiseasesRecord setOpen={setOpen} />
            )}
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
            {t("General.RecordConditions")}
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
