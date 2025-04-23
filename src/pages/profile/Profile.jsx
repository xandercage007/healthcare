import {
  AccountCircle,
  AccountCircleOutlined,
  Close,
  Edit,
  Info,
  Key,
  Language,
  LogoutOutlined,
  NotificationsNone,
  PasswordOutlined,
  PermIdentitySharp,
  Person,
  PrivacyTip,
  Report,
  Support,
  SupportAgent,
  SupportAgentOutlined,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ProfileItem from "../../components/Profile/ProfileItem";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import { useGetUserInfoMutation } from "./endpoints";
import { logOutAction, setProfileInfoAction } from "../../slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment/moment";
import ProfileInfo from "../../components/ProfileItems/ProfileInfo";
import SupportProfile from "../../components/ProfileItems/SupportProfile";
import AboutUs from "../../components/ProfileItems/AboutUs";
import PrivacyAndPolicies from "../../components/ProfileItems/PrivacyAndPolicies";
import ChangePassword from "../../components/ProfileItems/ChangePassword";
import ChdRecord from "../../components/HealthPressure/ChdRecord";
import ProfileForm from "../../components/Profile/ProfileForm";
import ChangeLng from "../../components/ChangeLng/ChangeLng";
export default function Profile() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [getUserInfo] = useGetUserInfoMutation();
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
      id: "privacy",
      title: t("Profile.Privacy"),
      icon: <PrivacyTip />,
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
    // {
    //   id: "changelng",
    //   title: t("Profile.ChangeLng"),
    //   icon: <Language />,
    //   color: "rgb(0, 210, 211)",
    // },
  ];
  useEffect(() => {
    getUserInfo().then((res) => {
      dispatch(setProfileInfoAction(res.data.data));
    });
  }, []);
  const handleOpen = (item) => {
    setSelectedItem(item);
    if (
      item.id === "account" ||
      item.id === "aboutus" ||
      item.id === "support" ||
      item.id === "privacy" ||
      item.id === "password" ||
      item.id === "chd" ||
      item.id === "changelng"
    ) {
      setOpen(true);
    }
  };
  return (
    <div className="pb-2">
      <Dialog open={openEdit} className="[&>div>div]:w-full [&>div>div]:m-1">
        <DialogActions>
          <IconButton onClick={(e) => setOpenEdit(false)}>
            <Close />
          </IconButton>
        </DialogActions>
        <DialogContent>
          <ProfileForm />
        </DialogContent>
      </Dialog>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{selectedItem?.title}</h2>
          <div className="mt-2 text-gray-600">
            {selectedItem?.id === "account" && (
              <ProfileInfo
                profile={profile}
                setOpen={setOpen}
                setOpenEdit={setOpenEdit}
              />
            )}
            {selectedItem?.id === "support" && <SupportProfile />}
            {selectedItem?.id === "aboutus" && <AboutUs />}
            {selectedItem?.id === "privacy" && <PrivacyAndPolicies />}
            {selectedItem?.id === "password" && (
              <ChangePassword setOpen={setOpen} />
            )}
            {selectedItem?.id === "chd" && <ChdRecord />}
            {/* {selectedItem?.id === "changelng" && <ChangeLng sx={{ mt: 2 }} />} */}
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
        <Box
          pt={0}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography fontSize={"1.5rem"} textAlign={"center"}>
            {profile.first_name + " " + profile.last_name}
          </Typography>
          <IconButton onClick={(e) => setOpenEdit(true)}>
            <Edit />
          </IconButton>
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
