import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Lottie from "react-lottie";

import animationData from "../../assets/animations/nurseCall.json";
import { useDispatch, useSelector } from "react-redux";
import { setNurseCall } from "../../slices/generalSlice";

export default function NurseCall() {
  const { nurseCall } = useSelector((state) => state.general);
  const [timer, setTimer] = useState(null);
  const { profile } = useSelector((state) => state.auth);
  const [countDown, setCountDown] = useState(5);
  const dispatch = useDispatch();
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };
  useEffect(() => {
    if (countDown === 0) {
      window.location.href = `tel:${profile?.emergency_number}`;
      dispatch(setNurseCall(false));
      setCountDown(5);
      return;
    }

    if (nurseCall)
      setTimer(
        setTimeout(() => {
          setCountDown((prev) => prev - 1);
        }, 1000)
      );

    return () => {
      if (timer) clearTimeout(timer);
    }; // تمیزکاری
  }, [nurseCall, countDown]);
  return (
    <Dialog open={nurseCall}>
      <DialogTitle textAlign={"center"}>Nurse call</DialogTitle>
      <DialogContent className="relative">
        <Lottie options={defaultOptions} width={200} height={200} />
        <Typography
          className="absolute top-10 left-[7rem]"
          fontWeight={700}
          fontSize={"2rem"}
          textAlign={"center"}
        >
          {countDown}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
