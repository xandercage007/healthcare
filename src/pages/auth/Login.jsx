import { Box, Button, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { isAuthAction, setLoginInfoAction } from "../../slices/authSlice";
import { useCheckTokenMutation, useLoginMutation } from "./endpoints";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
export default function Login() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [login] = useLoginMutation();
  const [checkToken] = useCheckTokenMutation();
  const nav = useNavigate();
  const schema = yup
    .object({
      username: yup
        .string()
        .required(
          t("Errors.RequiredField", { fieldName: t("Labels.UserName") })
        ),
      password: yup
        .string()
        .required(
          t("Errors.RequiredField", { fieldName: t("Labels.Password") })
        ),
    })
    .required();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const isAuth = useSelector((state) => state.auth.authorized);

  const loginHandler = async (data) => {
    dispatch(setLoginInfoAction(data));
    login({ username: data.username, password: data.password }).then((res) => {
      if (res.data.status) {
        localStorage.setItem("token", res.data.data.access);
        localStorage.setItem("refresh", res.data.data.refresh);
        dispatch(isAuthAction(true));
        nav("/");
      } else {
        dispatch(isAuthAction(false));
      }
    });
  };
  useEffect(() => {
    if (isAuth || localStorage.getItem("token")) {
      nav("/");
    }
  }, [isAuth]);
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
      <Typography
        fontSize={"3rem"}
        color="var(--color-white)"
        sx={{ justifySelf: "flex-start" }}
      >
        {t("Auth.Login")}
      </Typography>
      <div className="absolute -right-28 -top-48 bg-blue-700 w-80 h-80 rounded-full" />
      <div className="absolute -right-[15%] -bottom-[65%] bg-blue-400 w-[600px] h-[600px] rounded-full" />
      <TextField
        {...register("username")}
        error={!!errors.username}
        helperText={errors.username?.message}
        label={t("Labels.UserName")}
      />
      <TextField
        {...register("password")}
        error={!!errors.password}
        helperText={errors.password?.message}
        type="password"
        sx={{ color: "var(--text-primary)" }}
        label={t("Labels.Password")}
      />
      <Button
        sx={{ mt: "10px", color: "var(--text-primary)" }}
        onClick={handleSubmit(loginHandler)}
      >
        {t("Auth.Login")}
      </Button>
      <Button
        sx={{
          backgroundColor: "transparent",
          color: "var(--color-white)",
        }}
        onClick={(e) => nav("/signup")}
      >
        {t("Auth.SignUp")}
      </Button>
    </Box>
  );
}
