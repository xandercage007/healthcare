import { Button, InputAdornment, ListItem, TextField } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, List } from "@mui/material";
import { Scale } from "@mui/icons-material";
import moment from "moment";
import React, { useState } from "react";
import { toast } from "react-toastify";
import {
  useCreateBmiMutation,
  useCreateHeightMutation,
  useCreateWeightMutation,
} from "./endpoints";
import { useTranslation } from "react-i18next";
import dayjs, { Dayjs } from "dayjs";

export default function Height({ setOpen }) {
  const { t } = useTranslation();
  const [data, setData] = useState({
    measured_type: "gregorian",
    date: dayjs(),
    measured_at: null,
    value: null,
  });
  const [createBmi] = useCreateBmiMutation();
  const [createHight] = useCreateHeightMutation();
  const sendData = () => {
    setOpen(false);
    createHight([
      {
        ...data,
        measured_at: moment(data.date.toISOString()).format("YYYY-MM-DD"),
      },
    ]).then(
      (res) => res.data.status === 201 && toast.success("Successfuly saved")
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
              onChange={(e) => setData({ ...data, date: e })}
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
            value={data.value}
            onChange={(e) => setData({ ...data, value: e.target.value })}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="end" sx={{ zIndex: 9999 }}>
                    <Scale fontSize="medium" />
                  </InputAdornment>
                ),
              },
            }}
            fullWidth
            label={t("Labels.Height")}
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
