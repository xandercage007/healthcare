import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Description,
  DescriptionOutlined,
  Home,
  HomeMaxOutlined,
  Menu,
  Person2Outlined,
  Window,
  WindowOutlined,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export default function NavbarLayout({ children, styleObject = {} }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  const navbars = [
    { icon: <Home />, name: t("Path.Home"), link: "/" },
    { icon: <DescriptionOutlined />, name: t("Path.Report")},
    { icon: <Person2Outlined />, name: t("Path.Profile"), link: "/profile" },
    { icon: <WindowOutlined />, name: t("Path.Menu") },
  ];
  return (
    <div className={`bg-[#fafafa]`}>
      <div className={`flex-grow overflow-y-auto pb-14`} style={styleObject}>
        {children}
      </div>
      <div
        // onClick={() => dispatch(backDropFloatingAction(false))}
        className={`w-full h-full z-40 bg-[#fafafa] fixed top-0 bottom-0 ${
          false ? "opacity-80 visible" : "opacity-0 invisible"
        } transition-all duration-300`}
      ></div>
      <div className={`w-full fixed bottom-0 z-50`}>
        {/* {floatingButton && (
          <FloatingButton
            onClicked={() => dispatch(backDropFloatingAction(false))}
          />
        )} */}
        <ul
          className={`relative flex justify-between gap-3 w-full max-w-full relative py-3 pe-7 ps-9 z-50`}
        >
          <div className="bg-white w-full h-10 absolute bottom-0 left-0"></div>
          {navbars.map((item) => {
            const isMatch = pathname === item.link;
            return (
              <motion.li
                initial={{ width:"3rem", height: "3rem" }}
                animate={{ width: isMatch ? "8rem" : "3rem", height: "3rem" }}
                transition={{  duration: .3, ease: "easeOut" }}
                key={item.name}
                style={{
                  backgroundColor: isMatch
                    ? "var(--primary-color)"
                    : "var(--background-page)",
                }}
                className="z-50 transition duration-500 flex justify-center items-center gap-1 rounded-full outline outline-[5px] outline-white shadow-[0_0_8px_rgba(255,255,255,1)]"
              >
                <Link
                  to={item.link}
                  className={`flex justify-center items-center gap-2 cursor-pointer`}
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
    </div>
  );
}
