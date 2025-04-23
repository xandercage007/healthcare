import {
  Button,
  InputAdornment,
  ListItem,
  MenuItem,
  TextField,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Box, List } from "@mui/material";
import { Scale } from "@mui/icons-material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  useCreateCholestrolMutation,
  useCreateWeightMutation,
} from "./endpoints";
import { useTranslation } from "react-i18next";
import dayjs, { Dayjs } from "dayjs";

export default function Cholestrol({ setOpen }) {
  const { t } = useTranslation();
  const [data, setData] = useState({
    measured_type: "gregorian",
    date: dayjs(),
    measured_at: null,
    value: null,
  });
  const [createCholestrol] = useCreateCholestrolMutation();
  const [typeInput, setTypeInput] = useState("mgdl");
  const sendData = () => {
   
    const calcValue = typeInput == "mgdl" ? data.value : data.value * 18.0156;

    createCholestrol({
      value: typeInput == "mmoll" ? calcValue.toFixed(0) : calcValue,
      measured_at: moment(data.date.toISOString()).format("YYYY-MM-DD"),
    }).then((res) => {
      setOpen(false);
      res.data.status === 201 && toast.success(t("ToastMessage.SuccessSaved"));
    });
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
              onChange={(e) => setData((prev) => ({ ...prev, date: e }))}
              format="YYYY-MM-DD"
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
            <MenuItem value={"mgdl"}>{t("Labels.MgDl")}</MenuItem>
            <MenuItem value={"mmoll"}>{t("Labels.Mmoll")}</MenuItem>
          </TextField>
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
            label={t("Labels.Cholestrol", { type: typeInput })}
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
