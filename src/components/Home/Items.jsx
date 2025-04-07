import { Box, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import CardItem from '../CardItem/CardItem'
import blood from "../../assets/items/new/blood.png";
import cancer from "../../assets/items/new/cancer.jpg";
import bowel from "../../assets/items/new/bowel.jpg";
import heart from "../../assets/items/original/heart.png";
export default function Items({ data }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-4 py-4 px-3">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography>{t("Profile.Condition")}</Typography>
        <Typography>Health</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: "1",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: ".5rem",
        }}
      >
        <CardItem
          image={heart}
          title={t("Health.Heart")}
          data={data}
          urlTo="heartConditions"
        />
        <CardItem
          image={blood}
          title={t("Health.BloodSugar")}
          data={data}
          urlTo="bloodConditions"
        />
        <CardItem
          image={cancer}
          title={t("Health.Lung")}
          data={data}
          urlTo="lungConditions"
        />
        {/* <CardItem
          image={bowel}
          title={t("Health.Pancreas")}
          data={data}
          urlTo="pancreasConditions"
        /> */}
      </Box>
    </div>
  );
}
