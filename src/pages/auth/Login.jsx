import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { isAuthAction, setLoginInfoAction } from "../../slices/authSlice";
import {
  useCheckTokenMutation,
  useForgotPasswordMutation,
  useLoginMutation,
  useResetPasswordMutation,
} from "./endpoints";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Close, Password, PasswordOutlined, Person } from "@mui/icons-material";
import { toast } from "react-toastify";
import Otp from "../../components/Otp/Otp";
import logo from "../../assets/images/logo.png";
import ChangeLng from "../../components/ChangeLng/ChangeLng";
import { Eye, EyeClosed } from "lucide-react";
import zIndex from "@mui/material/styles/zIndex";
export default function Login() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [login] = useLoginMutation();
  const [openForgot, setOpenForgot] = useState(false);
  const [openCodeVerify, setOpenCodeVerify] = useState(false);
  const [forgotPassword] = useForgotPasswordMutation();
  const [checkToken] = useCheckTokenMutation();
  const [resetPassword] = useResetPasswordMutation();
  const [showPass, setShowPass] = useState(false);
  const { username, email_or_phone } = useSelector((state) => state.auth);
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
    login({ username: data.username, password: data.password })
      .then((res) => {
        if (res.data.status === 200) {
          localStorage.setItem("token", res.data.data.access);
          localStorage.setItem("refresh", res.data.data.refresh);
          dispatch(isAuthAction(true));
          nav("/");
        } else {
          dispatch(isAuthAction(false));
          toast.error(t("Errors.LoginFailed"));
        }
      })
      .catch((res) => {
        toast.error(t("Errors.LoginFailed"));
      });
  };
  useEffect(() => {
    if (isAuth) {
      nav("/");
    }
  }, []);
  const handleForgotPassword = (data) => {
    setOpenForgot(true);
    forgotPassword({ username }).then((res) => {
      if (res.data.status === 200) {
        setOpenForgot(false);
        setOpenCodeVerify(true);
      }
    });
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
      <Otp
        open={openCodeVerify}
        setOpen={setOpenCodeVerify}
        resetPassword={true}
      />
      <Dialog open={openForgot}>
        <DialogActions>
          <IconButton onClick={(e) => setOpenForgot(false)}>
            <Close />
          </IconButton>
        </DialogActions>
        <DialogTitle fontSize={"1rem"}>
          {t("Labels.EnterUserNameAndEmail")}
        </DialogTitle>
        <DialogContent className="flex flex-col items-center justify-center gap-5">
          <TextField
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) =>
              dispatch(
                setLoginInfoAction({
                  username: e.target.value,
                  password: "",
                  email_or_phone,
                })
              )
            }
            value={username}
            label={t("Labels.UserName")}
          />
          <TextField
            fullWidth
            onChange={(e) =>
              dispatch(
                setLoginInfoAction({
                  username,
                  password: "",
                  email_or_phone: e.target.value,
                })
              )
            }
            value={email_or_phone}
            label={t("Labels.EmailOrPhone")}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleForgotPassword}
            sx={{
              backgroundColor: "var(--primary-color)",
              color: "var(--color-white)",
            }}
          >
            {t("Labels.ResetPassword")}
          </Button>
        </DialogActions>
      </Dialog>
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

      <div className="absolute -right-28 -top-48 bg-[#00cec9] w-80 h-80 rounded-full shadow-xl" />
      <div className="absolute -right-[15%] -bottom-[65%] bg-[#00b894] w-[600px] h-[600px] rounded-full shadow-[0px_0px_25px_rgba(0,0,0,0.2)]" />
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
        type={showPass ? "text" : "password"}
        sx={{ color: "var(--text-primary)" }}
        label={t("Labels.Password")}
      >
        {showPass ? (
          <Eye fontSize="medium" onClick={(e) => setShowPass(false)} />
        ) : (
          <EyeClosed fontSize="medium" onClick={(e) => setShowPass(true)} />
        )}
      </TextField>
      <Link
        className="flex items-center justify-start gap-1"
        onClick={(e) => setOpenForgot(true)}
      >
        <Typography color="var(--color-white)" fontSize={"1rem"} ml={1}>
          {t("Auth.ForgotPassword")}
        </Typography>
      </Link>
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
      {/* <ChangeLng /> */}
    </Box>
  );
}
