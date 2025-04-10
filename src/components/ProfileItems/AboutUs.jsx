import { Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

export default function AboutUs() {
  const { t } = useTranslation();
  return (
    <div className="">
      <Typography>{t("General.AboutUsDescription")}</Typography>
    </div>
  );
}
