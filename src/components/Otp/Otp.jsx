import { CloseOutlined, EditOutlined, Lock } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  InputAdornment,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ReactCodeInput from "react-code-input";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setOtpAction } from "../../slices/authSlice";
import {
  useResetPasswordMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
} from "../../pages/auth/endpoints";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Eye, EyeClosed } from "lucide-react";

export default function Otp({
  open,
  setOpen,
  urlTo = "/",
  resetPassword = false,
}) {
  const { t } = useTranslation();
  const { code, username, email_or_phone, token_type, password } = useSelector(
    (state) => state.auth
  );
  const nav = useNavigate();
  const dispatch = useDispatch();
  const [verifyOtp] = useVerifyOtpMutation();
  const [createResetPassword] = useResetPasswordMutation();
  const [showPass, setShowPass] = useState(false);
  const [new_password, setNewPassword] = useState("");
  const handleCodeInputChange = (value) => {
    dispatch(setOtpAction(value));
  };
  const handleVerifyOtp = () => {
    resetPassword
      ? createResetPassword({
          code,
          email_or_phone,
          username,
          new_password,
        }).then((res) => {
          if (res.data.status === 200) {
            toast.success("Your password is changed");
            setOpen(false);
          }
        })
      : verifyOtp({ code, username, email_or_phone, token_type, password })
          .then((res) => {
            localStorage.setItem("token", res.data.data.tokens.access);
            localStorage.setItem("refresh", res.data.data.tokens.refresh);
            nav(urlTo, { replace: true });
          })
          .catch((res) => {
            console.log(res);
          });
  };
  // useEffect(() => {
  //   if (code.length == 6) {
  //     handleVerifyOtp();
  //   }
  // }, [code]);
  return (
    <Dialog open={open} sx={{ zIndex: 9999999999 }}>
      <DialogTitle textAlign={"center"}>{t("Auth.EnterOtp")}</DialogTitle>
      <DialogContent
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 4,
          overflowX: "hidden",
        }}
      >
        <ReactCodeInput
          type={"tel"}
          name={"Code"}
          fields={6}
          inputMode={"tel"}
          autoFocus={true}
          className={"!flex flex-row mt-5"}
          inputStyle={{
            height: "45px",
            width: "35px",
            padding: "10px 0",
            marginInline: ".1em",
            borderRadius: "10px",
            textAlign: "center",
            fontSize: "32px",
            fontWeight: "bold",
          }}
          value={code}
          onChange={(value) => handleCodeInputChange(value)}
        />
        {resetPassword && (
          <TextField
            fullWidth
            name="new_password"
            type={showPass ? "text" : "password"}
            label={"New password"}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button startIcon={<Lock />} onClick={handleVerifyOtp}>
          {t("Auth.VerifyOtp")}
        </Button>

        <Button
          startIcon={<CloseOutlined />}
          onClick={(e) => setOpen(false)}
          sx={{
            backgroundColor: "var(--error-color)",
            color: "var(--text-primary)",
          }}
        >
          {t("Labels.Cancel")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
