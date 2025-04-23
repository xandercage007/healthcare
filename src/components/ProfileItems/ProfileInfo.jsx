import { Edit } from "@mui/icons-material";
import { Button, Divider, ListItem, Typography } from "@mui/material";
import { Box, List } from "@mui/material";
import moment from "moment";
import React from "react";
import { useTranslation } from "react-i18next";

export default function ProfileInfo({ profile = {}, setOpen, setOpenEdit }) {
  const { t } = useTranslation();
  return (
    <Box className={""}>
      <Button
        onClick={(e) => {
          setOpen(false);
          setOpenEdit(true);
        }}
        startIcon={<Edit />}
      >
        {t("Labels.Edit")}
      </Button>
      <List>
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>{t("Profile.BirthDate")}</Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {profile?.birthdate}
          </Typography>
        </ListItem>
        <Divider />
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>{t("Profile.Gender")}</Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {profile?.gender}
          </Typography>
        </ListItem>
        <Divider />
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>{t("Profile.Email")}</Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {profile?.email}
          </Typography>
        </ListItem>
        <Divider />
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>{t("Profile.Education")}</Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {profile?.education}
          </Typography>
        </ListItem>
        <Divider />
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>{t("Profile.Age")}</Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {moment().diff(profile?.birthdate, "year")}
          </Typography>
        </ListItem>
        <Divider />
        <ListItem className="flex flex-col gap-1 !items-start">
          <Typography fontWeight={700}>
            {t("Profile.EmergencyNumber")}
          </Typography>
          <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
            {profile?.emergency_number}
          </Typography>
        </ListItem>
      </List>
    </Box>
  );
}
