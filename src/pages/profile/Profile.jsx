import {
  AccountCircle,
  AccountCircleOutlined,
  Info,
  Key,
  LogoutOutlined,
  NotificationsNone,
  PasswordOutlined,
  PermIdentitySharp,
  Person,
  Support,
  SupportAgent,
  SupportAgentOutlined,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Divider,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ProfileItem from "../../components/Profile/ProfileItem";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import { useGetUserInfoFetchMutation, useGetUserInfoQuery } from "./endpoints";
import { logOutAction, setProfileInfoAction } from "../../slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment/moment";

export default function Profile() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [getUser] = useGetUserInfoFetchMutation();
  const dispatch = useDispatch();
  const { profile } = useSelector((state) => state.auth);
  const profileItmes = [
    {
      id: "account",
      title: t("Profile.AccountDetails"),
      icon: <AccountCircleOutlined />,
      color: "rgb(10, 189, 227)",
    },
    {
      id: "permissions",
      title: t("Profile.Permissions"),
      icon: <Key />,
      color: "rgb(255, 159, 67)",
    },
    {
      id: "password",
      title: t("Profile.ChangePassword"),
      icon: <PasswordOutlined />,
      color: "rgb(254, 202, 87)",
    },
    {
      id: "support",
      title: t("Profile.Support"),
      icon: <SupportAgentOutlined />,
      color: "rgb(29, 209, 161)",
    },
    {
      id: "aboutus",
      title: t("Profile.AboutUs"),
      icon: <Info />,
      color: "rgb(0, 210, 211)",
    },
  ];
  useEffect(() => {
    getUser().then((res) => {
      dispatch(setProfileInfoAction(res.data.data));
    });
  }, []);
  const handleOpen = (item) => {
    setSelectedItem(item);
    if (
      item.id === "account" ||
      item.id === "aboutus" ||
      item.id === "support"
    ) {
      setOpen(true);
    }
  };
  return (
    <div className="pb-2">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{selectedItem?.title}</h2>
          <div className="mt-2 text-gray-600">
            {selectedItem?.id === "account" && (
              <Box className={""}>
                <List>
                  <ListItem className="flex flex-col gap-1 !items-start">
                    <Typography fontWeight={700}>
                      {t("Profile.BirthDate")}
                    </Typography>
                    <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
                      {profile.birthdate}
                    </Typography>
                  </ListItem>
                  <Divider />
                  <ListItem className="flex flex-col gap-1 !items-start">
                    <Typography fontWeight={700}>
                      {t("Profile.Gender")}
                    </Typography>
                    <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
                      {profile.gender}
                    </Typography>
                  </ListItem>
                  <Divider />
                  <ListItem className="flex flex-col gap-1 !items-start">
                    <Typography fontWeight={700}>
                      {t("Profile.Email")}
                    </Typography>
                    <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
                      {profile.email}
                    </Typography>
                  </ListItem>
                  <Divider />
                  <ListItem className="flex flex-col gap-1 !items-start">
                    <Typography fontWeight={700}>
                      {t("Profile.Education")}
                    </Typography>
                    <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
                      {profile?.education}
                    </Typography>
                  </ListItem>
                  <Divider />
                  <ListItem className="flex flex-col gap-1 !items-start">
                    <Typography fontWeight={700}>{t("Profile.Age")}</Typography>
                    <Typography fontWeight={300} fontSize={".8rem"} pl={1}>
                      {moment().diff(profile.birthdate, "year")}
                    </Typography>
                  </ListItem>
                  <Divider />
                </List>
              </Box>
            )}
            {selectedItem?.id === "support" && <Box></Box>}
            {selectedItem?.id === "aboutus" && <Box></Box>}
          </div>
        </SheetContent>
      </Sheet>
      <div className="mb-2 bg-[var(--bg-gray)] w-full h-72 rounded-b-[3rem] px-3 flex justify-center gap-2 flex-col pt-[5rem]">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              maxWidth: "10rem",
            }}
          >
            <Avatar
              variant="rounded"
              sx={{
                borderRadius: "1rem",
                width: "6rem",
                height: "6rem",
                border: "2px solid white",
                bgcolor: "var(--primary-color)",
              }}
            ></Avatar>
          </Box>
        </Box>
        <Box pt={0}>
          <Typography fontSize={"1.5rem"} textAlign={"center"}>
            {profile.first_name + " " + profile.last_name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
          }}
        ></Box>
      </div>
      <Box className="flex flex-col gap-2 px-2 items-center">
        {profileItmes.map((item, index) => (
          <ProfileItem
            key={index}
            title={item.title}
            icon={item.icon}
            color={item.color}
            onClick={(e) => handleOpen(item)}
          />
        ))}
        <Divider sx={{ margin: "5px 0", width: "calc(100dvw - 40px)" }} />
        <ProfileItem
          title={t("Profile.LogOut")}
          icon={<LogoutOutlined />}
          color={"red"}
          onClick={(e) => dispatch(logOutAction())}
        />
      </Box>
    </div>
  );
}
