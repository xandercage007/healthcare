import {
  BloodtypeOutlined,
  MedicalInformationOutlined,
} from "@mui/icons-material";
import {
  Button,
  InputAdornment,
  ListItem,
  MenuItem,
  TextField,
} from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, List } from "@mui/material";
import React, { useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import moment from "moment";
import { useCreateBloodSugarMutation } from "./endpoints";

export default function BloodGlucose({ setOpen }) {
  const { t } = useTranslation();
  const [data, setData] = useState({
    measured_type: "gregorian",
    date: dayjs(),
    measured_at: null,
    value: null,
    type: "fbs",
  });
  const [typeInput, setTypeInput] = useState("mg/dl");

  const [createBloodSugar] = useCreateBloodSugarMutation();
  const sendData = () => {
    setOpen(false);
    const calcValue =
      typeInput === "mmol/L" ? data.value * 18.0156 : data.value;
    createBloodSugar([
      {
        ...data,
        value: typeInput == "mmol/L" ? calcValue.toFixed(0) : calcValue,
        measured_at: moment(data.date.toISOString()).format("YYYY-MM-DD"),
      },
    ]).then(
      (res) =>
        res.data.status === 201 && toast.success(t("ToastMessage.SuccessSaved"))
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
              desktopModeMediaQuery="@media (min-width: 0px)"
              value={data.date}
              onChange={(e) => setData({ ...data, data: e })}
              format="YYYY-MM-DD"
              defaultValue={dayjs()}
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
            />
          </LocalizationProvider>
        </ListItem>
        <ListItem>
          <TextField
            fullWidth
            label={t("Labels.SelectTypeInput")}
            select
            value={typeInput}
            onChange={(e) => setTypeInput(e.target.value)}
          >
            <MenuItem value={"mg/dl"}>{t("Labels.MgDl")}</MenuItem>
            <MenuItem value={"mmol/L"}>{t("Labels.Mmoll")}</MenuItem>
          </TextField>
        </ListItem>
        <ListItem className="flex flex-col gap-1 !items-start">
          <TextField
            type="number"
            onChange={(e) => setData({ ...data, value: e.target.value })}
            value={data.value}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="end" sx={{ zIndex: 9999 }}>
                    <MedicalInformationOutlined fontSize="medium" />
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
            label={t("Labels.Glucose", { type: typeInput })}
            helperText={t("Labels.Example", { example: "80" })}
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
