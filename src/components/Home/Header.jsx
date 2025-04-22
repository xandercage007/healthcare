import {
  ArrowOutward,
  CallOutlined,
  ChatBubbleOutlineOutlined,
  ChatBubbleRounded,
  ChatOutlined,
  CloseOutlined,
  HealthAndSafety,
  MonitorHeart,
  MonitorHeartOutlined,
  NotificationsNone,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import NurseCall from "../NurseCall/NurseCall";
import { setNurseCall } from "../../slices/generalSlice";
import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import GaugeComponent from "react-gauge-component";
import CHDGuageChart from "../Charts/CHDGuageChart";
import CHDPiChart from "../Charts/CHDPiChart";
import CHDBarChart from "../Charts/CHDBarChart";
import logo from "../../assets/images/logo.png";
import chatbot from "../../assets/images/chatbot.png";
import { useGetCheckUpMutation } from "../../pages/home/endpoints";
import { toast } from "react-toastify";
export default function Header({ data }) {
  const { t } = useTranslation();
  const [openCheckUp, setCheckUp] = useState(false);
  const [randomPercent, setRandomPercent] = useState(10);
  const [getCheckUp] = useGetCheckUpMutation();
  const [welcome, setWelcome] = useState("");
  const { profile } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const checkupHandler = () => {
    setRandomPercent(Math.floor(Math.random() * 50));
    setCheckUp(true);
    getCheckUp()
      .then((res) => {
        if (res.data?.status === 200) {
          console.log(res);
        } else {
          toast.error(res.error?.data?.detail);
        }
      })
      .catch((res) => toast.error(res.data?.message));
  };
  const getButtonColor = () => {
    if (data?.cardiovascular_risk_percentage > 20) return "#FF0000";
    if (data?.cardiovascular_risk_percentage > 11) return "#F58B19";
    if (data?.cardiovascular_risk_percentage < 11) return "#00FF00";
  };
  const welcomeMessage = () => {
    const now = new Date().getHours();
    console.log(now);

    if (now <= 12 && now >= 0) {
      setWelcome(t("Profile.Welcome"));
    }
    if (now >= 13 && now <= 16) {
      setWelcome(t("Profile.Welcome2"));
    }
    if (now >= 16 && now <= 20) {
      setWelcome(t("Profile.Welcome3"));
    }
    if (now >= 20 && now <= 23) {
      setWelcome(t("Profile.Welcome4"));
    }
  };
  useEffect(() => {
    welcomeMessage();
  }, [data]);
  return (
    <div className="bg-[var(--bg-gray)] w-full h-72 rounded-b-[3rem] py-4 px-3 flex justify-between flex-col">
      <Dialog
        open={openCheckUp}
        className="[&>div>div]:!w-full [&>div>div]:!mx-1"
      >
        <DialogActions>
          <IconButton onClick={(e) => setCheckUp(false)}>
            <CloseOutlined />
          </IconButton>
        </DialogActions>
        <DialogContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            overflowX: "hidden",
          }}
        >
          <CHDGuageChart value={data?.cardiovascular_risk_percentage} />
          <CHDPiChart contributions={data} />
          <CHDBarChart data={data} />
        </DialogContent>
      </Dialog>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            maxWidth: "17rem",
          }}
        >
          <Avatar
            onClick={(e) => nav("/profile")}
            sx={{
              border: "2px solid white",
            }}
          />
          <Box className="flex flex-col gap-1 justify-end">
            <Typography maxWidth={"10rem"}>{welcome}</Typography>
            <Typography maxWidth={"15rem"}>
              {profile.first_name + " " + profile.last_name}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            maxWidth: "10rem",
            backgroundColor: "var(--background-page)",
            borderRadius: "50%",
            width: "2.5rem",
            height: "2.5rem",
          }}
        >
          <img
            src={logo}
            width={"100%"}
            height={"100%"}
            className="object-contain"
          />
        </Box>
      </Box>
      <Box>
        <Typography fontSize={"2rem"}>{t("General.HowAreYou")}</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <Button
          className=""
          sx={{
            outline: "3px solid white",
            minWidth: "80px",
            height: "3rem",
            padding: "0.5rem 2rem",
            pr: ".5rem",
            color: "var(--text-primary)",
            borderRadius: "3rem",
            background: getButtonColor(),
            fontSize: ".7rem",
          }}
          onClick={checkupHandler}
        >
          <MonitorHeartOutlined
            fontSize="medium"
            sx={{
              background: "var(--color-white)",
              borderRadius: "50%",
              padding: ".3rem",
              fontSize: "1.8rem",
              ml: "16px",
            }}
          />
          {t("Home.CheckUp")}
        </Button>
        <Button
          onClick={(e) => nav("/consult")}
          className="flex justify-between items-center"
          sx={{
            outline: "3px solid white",
            minWidth: "80px",
            height: "3rem",
            padding: "0.5rem 2rem",
            pr: ".5rem",
            color: "var(--text-primary)",
            borderRadius: "3rem",
            background: "#FFA07F",
            fontSize: ".7rem",
            overflow: "hidden",
          }}
        >
          <img src={chatbot} className="object-contain w-8 h-8 ml-2" />
          {/* <ChatOutlined
            fontSize="medium"
            sx={{
              background: "var(--color-white)",
              borderRadius: "50%",
              padding: ".3rem",
              fontSize: "1.8rem",
              mr: "16px",
            }}
          /> */}
          <Typography width={"100%"} fontSize={"inherit"}>
            {t("Home.Consult")}
          </Typography>
        </Button>
        <Button
          onClick={(e) => dispatch(setNurseCall(true))}
          className=""
          sx={{
            minWidth: "0",
            minHeight: "0",
            outline: "3px solid white",
            width: "3rem",
            height: "3rem",
            color: "var(--text-primary)",
            borderRadius: "3rem",
            background: "var(--primary-color)",
          }}
        >
          <CallOutlined
            fontSize="small"
            sx={{
              transform: "rotate(270deg)",
              borderRadius: "50%",
              color: "var(--color-white)",
            }}
          />
        </Button>
      </Box>
    </div>
  );
}
