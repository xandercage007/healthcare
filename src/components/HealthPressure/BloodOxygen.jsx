import {
  BloodtypeOutlined,
  MedicalInformation,
  MonitorHeartOutlined,
} from "@mui/icons-material";
import { Button, InputAdornment, ListItem, TextField } from "@mui/material";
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
import moment from "moment";
import { toast } from "react-toastify";
import { useCreateBloodOxygenMutation } from "./endpoints";

export default function BloodOxygen({ setOpen }) {
  const { t } = useTranslation();
  const [data, setData] = useState({
    measured_type: "gregorian",
    date: dayjs(),
    measured_at: null,
    value: null,
  });
  const [createBloodOxygen] = useCreateBloodOxygenMutation();
  const sendData = () => {
    setOpen(false);
    createBloodOxygen([
      {
        ...data,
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
              onChange={(e) => setData({ ...data, date: e })}
              value={data.date}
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
        <ListItem className="flex flex-col gap-1 !items-start">
          <TextField
            type="number"
            onChange={(e) => setData({ ...data, value: e.target.value })}
            value={data.value}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="end" sx={{ zIndex: 9999 }}>
                    <MonitorHeartOutlined fontSize="medium" />
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
            label={t("Labels.Oxygen")}
            helperText={t("Labels.Example", { example: "95" })}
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
