import {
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

export default function ConditionsCard({ data = [], title = "", icon }) {
  const params = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <Box className="w-full flex justify-between items-center relative h-16 bg-[var(--bg-gray)] rounded-[20px] ">
      <Dialog open={open}>
        <DialogActions>
          <IconButton onClick={(e) => setOpen(false)}>
            <Close />
          </IconButton>
        </DialogActions>
        <DialogContent>
          <BloodPresChart data={data} />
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
          <Typography color="vat(--text-primary)">
            {data[0]?.systolic ? data[0]?.systolic : data[0]?.value}
          </Typography>
          <Typography color="var(--primary-color)">
            {data[0]?.diatolic ? data[0]?.diatolic : ""}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{ marginInline: "auto" }}
        className="right-1 flex items-center justify-between absolute backdrop:blur-sm bg-transparent p-2 gap-4"
      >
        <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full" />
        <Typography fontSize={".8rem"}>
          {data[0]?.measured_at &&
            moment(data[0]?.measured_at).format("YYYY-MM-DD")}
        </Typography>
      </Box>
    </Box>
  );
}
