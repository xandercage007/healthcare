import { Divider, Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

export default function PrivacyAndPolicies() {
  const { t } = useTranslation();
  return (
    <div className="overflow-y-auto max-h-[400px]">
      <Typography>{t("General.PrivacyDescriptions")}</Typography>
      <Divider sx={{ my: 1 }} />
      <Typography fontWeight={800}>{t("Profile.Terms")}</Typography>
      <Typography>{t("General.TermsAndConditions")}</Typography>
    </div>
  );
}
