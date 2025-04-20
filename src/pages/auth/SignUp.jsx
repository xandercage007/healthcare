import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useSendOtpMutation } from "./endpoints";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Otp from "../../components/Otp/Otp";
import { useDispatch } from "react-redux";
import { setSignUpInfoAction } from "../../slices/authSlice";
import logo from "../../assets/images/logo.png";
import ChangeLng from "../../components/ChangeLng/ChangeLng";
export default function SignUp() {
  const { t } = useTranslation();
  const [openOtpModal, setOtpModal] = useState(false);
  const dispatch = useDispatch();
  const schema = yup
    .object({
      username: yup
        .string()
        .required(
          t("Errors.RequiredField", { fieldName: t("Labels.UserName") })
        ),
      email_or_phone: yup
        .string()
        .email(t("Errors.EmailInvalid"))
        .required(
          t("Errors.RequiredField", { fieldName: t("Labels.EmailOrPhone") })
        ),
      password: yup
        .string()
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/,
          t("Errors.Min8Char")
        ),
    })
    .required();
  const nav = useNavigate();
  const [sendOtp] = useSendOtpMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const signUpHandler = async (data) => {
    dispatch(setSignUpInfoAction(data));
    sendOtp({
      username: data.username,
      email_or_phone: data.email_or_phone,
    })
      .then((res) => {
        res.data.data.is_user_exists === false
          ? setOtpModal(true)
          : setOtpModal(false);
      })
      .catch((res) => {
        console.log(res);
      });
    console.log(data);
  };
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: "var(--primary-color)",
        height: "100dvh",
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        padding: "3rem 2rem",
        gap: "1.5rem",
      }}
    >
      <Box className="flex justify-between items-center gap-2">
        <Typography
          fontSize={"3rem"}
          color="var(--color-white)"
          sx={{ justifySelf: "flex-start" }}
        >
          {t("Auth.Login")}
        </Typography>
        <img src={logo} width={104} height={104} style={{ zIndex: 99 }} />
      </Box>

      <div className="absolute -right-28 -top-48 bg-[#00cec9] w-80 h-80 rounded-full" />
      <div className="absolute -right-[15%] -bottom-[65%] bg-[#00b894] w-[600px] h-[600px] rounded-full" />
      <TextField
        {...register("email_or_phone")}
        label={t("Labels.EmailOrPhone")}
        error={!!errors.email_or_phone}
        helperText={errors.email_or_phone?.message}
      />
      <TextField
        {...register("username")}
        label={t("Labels.UserName")}
        error={!!errors.username}
        helperText={errors.username?.message}
      />
      <TextField
        {...register("password")}
        label={t("Labels.Password")}
        error={!!errors.password}
        helperText={errors.password?.message}
      />
      <Button
        sx={{
          backgroundColor: "transparent",
          color: "var(--color-white)",
        }}
        onClick={handleSubmit(signUpHandler)}
      >
        {t("Auth.SignUp")}
      </Button>
      <Button
        sx={{ mt: "10px", color: "var(--text-primary)" }}
        onClick={(e) => nav("/login")}
      >
        {t("Auth.Login")}
      </Button>
      {/* <ChangeLng /> */}
      <Otp open={openOtpModal} setOpen={setOtpModal} urlTo="/information" />
    </Box>
  );
}
