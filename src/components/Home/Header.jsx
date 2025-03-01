import {
  ArrowOutward,
  CallOutlined,
  ChatBubbleOutlineOutlined,
  ChatBubbleRounded,
  ChatOutlined,
  HealthAndSafety,
  MonitorHeart,
  MonitorHeartOutlined,
  NotificationsNone,
} from "@mui/icons-material";
import { Avatar, Box, Button, Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

export default function Header() {
  const { t } = useTranslation();
  return (
    <div className="bg-[var(--bg-gray)] w-full h-72 rounded-b-[3rem] py-4 px-3 flex justify-between flex-col">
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
            sx={{
              border: "2px solid white",
            }}
          />
          <Typography>{t("Profile.Welcome")}</Typography>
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
        <Typography fontSize={"2rem"}>How are you feeling today</Typography>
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
            background: "var(--background-page)",
            fontSize: ".7rem",
          }}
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
          {t("Auth.SignUp")}
        </Button>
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
          {t("Auth.SignUp")}
        </Button>
        <Button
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
