import {
  ArrowRight,
  ArrowRightAltOutlined,
  ArrowRightOutlined,
  FavoriteBorder,
  HourglassEmpty,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from "@mui/icons-material";
import { Box, Button, Icon, Typography } from "@mui/material";
import React from "react";

export default function ProfileItem({
  onClick,
  title = "",
  icon = <HourglassEmpty />,
  color = "var(--primary-color)",
}) {
  return (
    <Button
      onClick={onClick}
      className="w-full flex justify-between items-center relative h-16 !bg-[var(--bg-gray)] !rounded-[20px] "
    >
      <Box
        sx={{ marginInline: "auto" }}
        className="left-1 flex items-center justify-between absolute backdrop:blur-sm bg-transparent p-2 gap-4"
      >
        <KeyboardArrowLeft />
      </Box>
      <Box
        sx={{
          direction: "rtl",
          marginInline: "auto",
          backgroundColor: "transparent",
          backdropFilter: "blur(5px)",
        }}
        className="absolute right-1 backdrop:blur-sm flex justify-between items-center gap-4 rounded-[20px]"
      >
        <Button
          className="flex justify-center items-center"
          sx={{
            backgroundColor: color,
            width: "3.5rem",
            height: "3.5rem",
            borderRadius: "20px",
          }}
        >
          <Icon
            fontSize="inherit"
            sx={{
              color: "var(--color-white)",
              width: "unset",
              height: "unset",
            }}
          >
            {icon}
          </Icon>
        </Button>
        <Box className="flex justify-center items-start">
          <Typography>{title}</Typography>
        </Box>
      </Box>
    </Button>
  );
}
