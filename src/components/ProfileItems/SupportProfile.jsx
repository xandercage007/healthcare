import { Call, Email } from "@mui/icons-material";
import { Divider, Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";

export default function SupportProfile() {
  const { t } = useTranslation();
  return (
    <div>
      <Typography>{t("General.SupportTitle")}</Typography>
      <Typography>{t("General.SupportTitle2")}</Typography>
      <Divider sx={{ my: 1 }} />
      <a
        href="tel:+31618590727"
        className="flex items-start gap-1 justify-center"
      >
        <Call />
        <Typography fontWeight={700}>
          {t("General.SupportTel", { phone: "+31618590727" })}
        </Typography>
      </a>
      <Divider sx={{ my: 1 }} />
      <a
        href="mailto:info@vivexahealth.com"
        className="flex items-start gap-1 justify-center"
      >
        <Email />
        <Typography fontWeight={700}>
          {t("General.SupportEmail", { email: "info@vivexahealth.com" })}
        </Typography>
      </a>
    </div>
  );
}
