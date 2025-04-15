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
export default function Header() {
  const { t } = useTranslation();
  const [openCheckUp, setCheckUp] = useState(false);
  const [randomPercent, setRandomPercent] = useState(10);
  const [welcome, setWelcome] = useState("");
  const { profile } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const checkupHandler = () => {
    setRandomPercent(Math.floor(Math.random() * 50));
    setCheckUp(true);
  };
  const getButtonColor = () => {
    if (randomPercent > 20) return "#FF0000";
    if (randomPercent > 11) return "#F58B19";
    if (randomPercent < 11) return "#00FF00";
  };
  const welcomeMessage = () => {
    const now = new Date().getHours();

    if (now <= 12 && now >= 0) {
      setWelcome(t("Profile.Welcome"));
    }
    if (now >= 13 && now <= 16) {
      setWelcome(t("Profile.Welcome2"));
    }
    if (now >= 16 && now <= 20) {
      setWelcome(t("Profile.Welcome3"));
    }
    if (now >= 20 && now <= 0) {
      setWelcome(t("Profile.Welcome4"));
    }
  };
  useEffect(() => {
    welcomeMessage();
  }, []);
  return (
    <div className="bg-[var(--bg-gray)] w-full h-72 rounded-b-[3rem] py-4 px-3 flex justify-between flex-col">
      <Dialog open={openCheckUp}>
        <DialogActions>
          <IconButton onClick={(e) => setCheckUp(false)}>
            <CloseOutlined />
          </IconButton>
        </DialogActions>
        <DialogContent>
          <GaugeComponent
            value={randomPercent}
            type="radial"
            style={{ margin: "10px" }}
            pointer={{ elastic: true }}
            labels={{
              tickLabels: {
                type: "inner",
                ticks: [{ value: 10 }, { value: 20 }],
              },
            }}
            arc={{
              padding: 0.02,
              width: 0.3,
              subArcs: [
                {
                  limit: 10,
                  color: "#5BE12C",
                  showTick: false,
                },
                {
                  limit: 11,
                  color: "#F5CD19",
                  showTick: false,
                },
                {
                  limit: 20,
                  color: "#F58B19",
                  showTick: false,
                },
                {
                  limit: 100,
                  color: "#EA4228",
                  showTick: false,
                },
              ],
            }}
          />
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
            maxWidth: "10rem",
          }}
        >
          <Avatar
            onClick={(e) => nav("/profile")}
            sx={{
              border: "2px solid white",
            }}
          />
          <Typography>
            {welcome + " " + profile.first_name + " " + profile.last_name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            maxWidth: "10rem",
            border: "2px solid white",
            backgroundColor: "var(--background-page)",
            borderRadius: "50%",
            width: "2.5rem",
            height: "2.5rem",
          }}
        >
          <NotificationsNone fontSize="medium" />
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
            pl: ".5rem",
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
              mr: "16px",
            }}
          />
          {t("Home.CheckUp")}
        </Button>
        <Button
          onClick={(e) => nav("/consult")}
          className=""
          sx={{
            outline: "3px solid white",
            minWidth: "80px",
            height: "3rem",
            padding: "0.5rem 2rem",
            pl: ".5rem",
            color: "var(--text-primary)",
            borderRadius: "3rem",
            background: "var(--background-page)",
            fontSize: ".7rem",
          }}
        >
          <ChatOutlined
            fontSize="medium"
            sx={{
              background: "var(--color-white)",
              borderRadius: "50%",
              padding: ".3rem",
              fontSize: "1.8rem",
              mr: "16px",
            }}
          />
          {t("Home.Consult")}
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
