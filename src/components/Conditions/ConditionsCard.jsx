import {
  Add,
  Bloodtype,
  Close,
  FavoriteBorder,
  HeartBroken,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import BloodPresChart from "../Charts/BloodPresChart";
import OxygenPresChart from "../Charts/OxygenPresChart";
import BloodGlucoseChart from "../Charts/BloodGlucoseChart";
import HeartRateChart from "../Charts/HeartRateChart";
import CholestrolChart from "../Charts/CholestrolChart";
import { useTranslation } from "react-i18next";
import { flushSync } from "react-dom";

export default function ConditionsCard({
  data = [],
  title = "",
  icon,
  chart = "",
  setOpenSheet,
  setSelectedItem,
  selectedItem,
}) {
  const { t } = useTranslation();
  const params = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <Box className="w-full flex justify-between items-center relative h-16 bg-[var(--bg-gray)] rounded-[20px] ">
      <Dialog open={open} className="[&>div>div]:!w-full [&>div>div]:!m-1">
        <DialogActions sx={{ width: "100% !important" }}>
          <Button
            onClick={(e) => {
              flushSync(() => {
                setSelectedItem(chart);
              });
              setOpenSheet(true);
              setOpen(false);
            }}
            startIcon={<Add />}
          >
            {t("Labels.AddNew")}
          </Button>
          <IconButton onClick={(e) => setOpen(false)}>
            <Close />
          </IconButton>
        </DialogActions>
        <DialogContent>
          {chart === "blood" && <BloodPresChart data={data} />}
          {chart === "oxygen" && <OxygenPresChart data={data} />}
          {chart === "glucose" && <BloodGlucoseChart data={data} />}
          {chart === "heart" && <HeartRateChart data={data} />}
          {chart === "cholestrol" && <CholestrolChart data={data} />}
        </DialogContent>
      </Dialog>
      <Box
        onClick={(e) => setOpen(true)}
        sx={{
          marginInline: "auto",
          backgroundColor: "transparent",
          backdropFilter: "blur(5px)",
        }}
        className="absolute left-1 backdrop:blur-sm flex justify-between items-center gap-4 rounded-[20px]"
      >
        <Button
          className="flex justify-center items-center"
          sx={{
            backgroundColor: "var(--primary-color)",
            width: "3.5rem",
            height: "3.5rem",
            borderRadius: "20px",
          }}
        >
          <Bloodtype sx={{ color: "var(--color-white)" }} />
        </Button>
        <Box className="flex justify-start items-center flex-row gap-1">
          <Typography fontSize={".8rem"}>{title}</Typography>
          <Typography color="var(--text-primary)">
            {data[data.length - 1]?.systolic
              ? data[data.length - 1]?.systolic
              : data[data.length - 1]?.value}
          </Typography>

          <Typography color="var(--text-primary)">
            {data[data.length - 1]?.diastolic
              ? "/ " + data[data.length - 1]?.diastolic
              : ""}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{ marginInline: "auto" }}
        className="right-1 flex items-center justify-between absolute backdrop:blur-sm bg-transparent p-2 gap-4"
      >
        <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full" />
        <Typography fontSize={".8rem"}>
          {data[data.length - 1]?.measured_at &&
            moment(data[data.length - 1]?.measured_at).format("YYYY-MM-DD")}
        </Typography>
      </Box>
    </Box>
  );
}
