import { BloodtypeOutlined } from "@mui/icons-material";
import { Button, InputAdornment, ListItem, TextField } from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  MobileDatePicker,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, List } from "@mui/material";
import React, { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { useTranslation } from "react-i18next";
import moment from "moment";
import "react-time-picker/dist/TimePicker.css";
import { useCreateBloodPressureMutation } from "./endpoints";
import { toast } from "react-toastify";
export default function BloodPressure({ setOpen }) {
  const { t } = useTranslation();
  const [data, setData] = useState({
    measured_type: "gregorian",
    date: dayjs(),
    time: dayjs(),
    measured_at: null,
    systolic: null,
    diastolic: null,
  });
  const [createBloodPressure] = useCreateBloodPressureMutation();
  const sendData = () => {
    setOpen(false);
    createBloodPressure([
      {
        ...data,
        measured_at:
          moment(data.date.toISOString()).format("YYYY-MM-DD") +
          " " +
          moment(data.date.toISOString()).format("HH:mm:ss"),
      },
    ]).then(
      (res) =>
        res.data.status === 201 ||
        (res.data.status === 200 &&
          toast.success(t("ToastMessage.SuccessSaved")))
    );
  };

  return (
    <Box className={""}>
      <List sx={{ "& li": { mb: "16px" } }}>
        <ListItem
          className="flex flex-col gap-1 !items-start"
          sx={{ position: "relative" }}
        >
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              onChange={(e) => setData({ ...data, date: e })}
              format="YYYY-MM-DD"
              value={data.date}
              label={t("Labels.Date")}
              slotProps={{
                layout: { sx: { zIndex: 99999 } },
                inputAdornment: {
                  sx: {
                    zIndex: 9999,
                  },
                },
                textField: { fullWidth: true, sx: { zIndex: 99999 } },
                popper: {
                  sx: { zIndex: "99999 !important" },
                },
              }}
              desktopModeMediaQuery="@media (min-width: 0px)"
            />
          </LocalizationProvider>
        </ListItem>
        <ListItem className="flex flex-col gap-1 !items-start">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <TimePicker
              onChange={(e) => setData({ ...data, time: e })}
              value={data.time}
              ampm={false}
              ampmInClock={false}
              format="HH:mm:ss"
              defaultValue={dayjs()}
              desktopModeMediaQuery="@media (min-width: 0px)"
              label={t("Labels.Time")}
              slotProps={{
                dialog: {
                  sx: { zIndex: 99999 },
                },
                mobilePaper: {
                  sx: { zIndex: 99999 },
                },
                layout: { sx: { zIndex: 99999 } },
                inputAdornment: {
                  sx: {
                    zIndex: 9999,
                  },
                },
                textField: { fullWidth: true, sx: { zIndex: 99999 } },
                popper: {
                  sx: { zIndex: "99999 !important" },
                },
              }}
            />
          </LocalizationProvider>
        </ListItem>
        <ListItem className="flex flex-col gap-1 !items-start">
          <TextField
            type="number"
            value={data.systolic}
            onChange={(e) => setData({ ...data, systolic: e.target.value })}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end" sx={{ zIndex: 9999 }}>
                    <BloodtypeOutlined />
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
            label={t("Labels.Pressure", { pressureType: "SYS" })}
            helperText={t("Labels.Example", { example: "80" })}
          />
        </ListItem>
        <ListItem className="flex flex-col gap-1 !items-start">
          <TextField
            value={data.diastolic}
            type="number"
            onChange={(e) => setData({ ...data, diastolic: e.target.value })}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end" sx={{ zIndex: 9999 }}>
                    <BloodtypeOutlined fontSize="medium" />
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
            label={t("Labels.Pressure", { pressureType: "DIA" })}
            helperText={t("Labels.Example", { example: "120" })}
          />
        </ListItem>
        <ListItem>
          <Button
            onClick={sendData}
            fullWidth
            sx={{
              color: "var(--color-white)",
              backgroundColor: "var(--primary-color)",
              fontWeight: 700,
            }}
          >
            {t("Labels.Save")}
          </Button>
        </ListItem>
      </List>
    </Box>
  );
}
