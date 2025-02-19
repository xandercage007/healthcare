import { ArrowOutward } from "@mui/icons-material";
import { Box, Button, Typography } from "@mui/material";
import React from "react";
import { useTranslation } from "react-i18next";
import bgDna from "../../assets/bg/bgDna.png";
import { useNavigate } from "react-router-dom";
import {motion} from 'framer-motion'
import { fadeInUp } from "../../animations/fadeInUp";

export default function SplashScreen() {
  const { t } = useTranslation();
  const nav = useNavigate()
  const handleLogin = ()=>{
    nav("/login")
  }
  const handleSignUp = ()=>{
    nav("/signUp")
  }
  return (
    <div
      className="flex justify-between flex-col gap-2 p-4 max-h-dvh max-w-md h-dvh overflow-hidden bg-primary-color relative"
      sx={{
        background: bgDna,
      }}
    >
      <Typography
        sx={{
          mt: ".5rem",
          textAlign: "right",
          fontSize: "3rem",
          color: "var(--color-white)",
        }}
      >
        Health Care App
      </Typography>

      <motion.div 
      {...fadeInUp}
      className="w-full z-50 absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
        <img className=" transform -scale-x-100 object-cover" src={bgDna} alt="bg" />
      </motion.div>
      <motion.div {...fadeInUp} transition={{duration:1}} className="absolute bg-[#005EE9] rounded-full w-52 h-52 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] shadow-[0px_0px_2px_rgba(0,0,0,.5)] z-10"/>

      <motion.div {...fadeInUp} transition={{duration:1}} className="absolute bg-[#005EE9] rounded-full w-80 h-80 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] shadow-[0px_0px_4px_rgba(0,0,0,.5)]"/>
      <div className="flex justify-center p-1">
        <div className="bg-white p-2 rounded-full">
          <Button
            onClick={handleLogin}
            className="before:content-[''] before:absolute before:-right-3 before:top-1/2 before:w-3 before:h-7 before:bg-white before:rounded-full before:-translate-y-1/2"
            sx={{
              minWidth: "150px",
              padding: "0.5rem 2rem",
              pr: ".5rem",
              color: "var(--text-primary)",
              borderRadius: "20px",
              background: "var(--background-page)",
            }}
          >
            {t("Auth.Login")}
            <ArrowOutward
              fontSize="large"
              sx={{
                background: "var(--color-white)",
                borderRadius: "50%",
                padding: ".3rem",
                fontSize: "2rem",
                color: "var(--primary-text)",
                ml: "16px",
              }}
            />
          </Button>
        </div>

        <div className="bg-white p-2 rounded-full">
          <Button
          onClick={handleSignUp}
            className="after:content-[''] after:absolute after:-left-3 after:top-1/2 after:w-3 after:h-7 after:bg-white after:rounded-full after:-translate-y-1/2"
            sx={{
              minWidth: "150px",
              padding: "0.5rem 2rem",
              pr: ".5rem",
              color: "var(--text-primary)",
              borderRadius: "20px",
              background: "var(--background-page)",
            }}
          >
            {t("Auth.SignUp")}
            <ArrowOutward
              fontSize="large"
              sx={{
                background: "var(--primary-color)",
                borderRadius: "50%",
                padding: ".3rem",
                fontSize: "2rem",
                color: "var(--color-white)",
                ml: "16px",
              }}
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
