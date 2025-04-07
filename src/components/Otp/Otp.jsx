import { CloseOutlined, EditOutlined, Lock } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import React, { useEffect } from "react";
import ReactCodeInput from "react-code-input";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setOtpAction } from "../../slices/authSlice";
import {
  useSendOtpMutation,
  useVerifyOtpMutation,
} from "../../pages/auth/endpoints";
import { useNavigate } from "react-router-dom";

export default function Otp({ open, setOpen, urlTo = "/" }) {
  const { t } = useTranslation();
  const { code, username, email_or_phone, token_type } = useSelector(
    (state) => state.auth
  );
  const nav = useNavigate();
  const dispatch = useDispatch();
  const [verifyOtp] = useVerifyOtpMutation();
  const handleCodeInputChange = (value) => {
    dispatch(setOtpAction(value));
  };
  const handleVerifyOtp = () => {
    verifyOtp({ code, username, email_or_phone, token_type })
      .then((res) => {
        localStorage.setItem("token", res.data.data.tokens.access);
        localStorage.setItem("refresh", res.data.data.tokens.refresh);
        nav(urlTo, { replace: true });
      })
      .catch((res) => {
        console.log(res);
      });
  };
  useEffect(() => {
    if (code.length == 6) {
      handleVerifyOtp();
    }
  }, [code]);
  return (
    <Dialog open={open}>
      <DialogTitle textAlign={"center"}>{t("Auth.EnterOtp")}</DialogTitle>
      <DialogContent sx={{ width: "100%" }}>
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
