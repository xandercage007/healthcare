import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowBackOutlined,
  Description,
  DescriptionOutlined,
  Grid3x3Outlined,
  Home,
  HomeMaxOutlined,
  Menu,
  Person2Outlined,
  Window,
  WindowOutlined,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Avatar, Box, Typography } from "@mui/material";
import { useGetMessagesMutation } from "../pages/reports/endpoints";

export default function NavbarLayout({ children, styleObject = {} }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const nav = useNavigate();
  const [getMessages] = useGetMessagesMutation();
  const [unreadMessages, setUnreadMessages] = useState(0);
  const noNavBar = [
    "/pancreasConditions",
    "/bloodConditions",
    "/lungConditions",
    "/heartConditions",
  ];
  const navbars = [
    { icon: <Home />, name: t("Path.Home"), link: "/" },
    {
      icon: <DescriptionOutlined />,
      name: t("Path.Reports"),
      link: "/messages",
    },
    { icon: <Person2Outlined />, name: t("Path.Profile"), link: "/profile" },
    { icon: <WindowOutlined />, name: t("Path.Menu"), link: "/menu" },
  ];
  const [isHidden, setIsHidden] = useState(false);

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 30) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  };
  useEffect(() => {
    getMessages().then((res) => {
      setUnreadMessages(
        res.data?.data.filter((item) => item.is_read === false).length
      );
    });
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div className={` `}>
      <div
        className={`flex-grow overflow-y-auto pb-14 relative`}
        style={styleObject}
      >
        {!isHidden && (
          <>
            {pathname !== "/" && (
              <Box
                className="max-w-md"
                sx={{
                  width: "100%",
                  position: "fixed",
                  top: 20,
                  px: 2,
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
                    border: "2px solid white",
                    backgroundColor: "var(--background-page)",
                    borderRadius: "50%",
                    width: "2.8rem",
                    height: "2.8rem",
                  }}
                  onClick={(e) => nav(-1)}
                >
                  <ArrowBackOutlined />
                  {/* <Typography>{t("Profile.Welcome")}</Typography> */}
                </Box>
                <Box>
                  <Typography>
                    {pathname.split("/").toString().charAt(1).toUpperCase() +
                      pathname.split("/").toString().slice(2)}
                  </Typography>
                </Box>
                <Box
                  onClick={(e) => nav("/menu")}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10px",
                    maxWidth: "10rem",
                    border: "2px solid white",
                    backgroundColor: "var(--background-page)",
                    borderRadius: "50%",
                    width: "2.8rem",
                    height: "2.8rem",
                  }}
                >
                  <WindowOutlined />
                </Box>
              </Box>
            )}
          </>
        )}
        {children}
      </div>
      {!noNavBar.includes(pathname) && (
        <>
          <div
            // onClick={() => dispatch(backDropFloatingAction(false))}
            className={`w-full h-full z-40 bg-[#fafafa] fixed top-0 bottom-0 ${
              false ? "opacity-80 visible" : "opacity-0 invisible"
            } transition-all duration-300`}
          ></div>
          <div className={`w-full fixed bottom-0 max-w-md z-50`}>
            {/* {floatingButton && (
          <FloatingButton
            onClicked={() => dispatch(backDropFloatingAction(false))}
          />
        )} */}
            <ul
              className={`relative flex justify-between gap-3 w-full max-w-full relative py-3 pe-7 ps-9 z-50  `}
            >
              <div className="bg-white w-full h-10 absolute bottom-0 left-0"></div>
              {navbars.map((item) => {
                const isMatch = pathname === item.link;
                return (
                  <motion.li
                    initial={{ width: "3rem", height: "3rem" }}
                    animate={{
                      width: isMatch ? "8rem" : "3rem",
                      height: "3rem",
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    key={item.name}
                    style={{
                      backgroundColor: isMatch
                        ? "var(--primary-color)"
                        : "var(--background-page)",
                    }}
                    className="relative z-50 transition duration-500 flex justify-center items-center gap-1 rounded-full outline outline-[5px] outline-white shadow-[0_0_8px_rgba(255,255,255,1)] cursor-pointer"
                  >
                    {item.link === "/messages" && unreadMessages > 0 && (
                      <div className="absolute -right-2 -top-2 bg-[--primary-color] w-7 h-7 flex justify-center items-center rounded-full shadow-[0px_0px_6px_rgba(0,0,0,.4)]">
                        <Typography fontWeight={700} textAlign={"center"}>
                          {unreadMessages}
                        </Typography>
                      </div>
                    )}
                    <Link
                      to={item.link}
                      className={`flex justify-center items-center gap-2 `}
                    >
                      <span
                        className={`${
                          isMatch
                            ? "text-[color:var(--color-white)]"
                            : "text-[color:var(--text-primary)]"
                        }`}
                      >
                        {item.icon}
                      </span>
                      {isMatch && (
                        <span
                          className={`select-none ${
                            isMatch
                              ? "text-[color:var(--color-white)]"
                              : "text-[color:var(--text-primary)]"
                          }`}
                        >
                          {item.name}
                        </span>
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
