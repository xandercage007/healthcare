import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useChangePasswordMutation } from "../../pages/profile/endpoints";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

export default function ChangePassword({ setOpen }) {
  const { t } = useTranslation();
  const [changePassword] = useChangePasswordMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(
      yup.object({
        old_password: yup
          .string()
          .required(
            t("Errors.RequiredField", { fieldName: t("Profile.OldPassword") })
          )
          .matches(
            /^(?=.*[a-z])(?=.*[0-9])(?=.{8,})/,
            "Must Contain 8 Characters, One Lowercase"
          ),
        new_password: yup
          .string()
          .required(
            t("Errors.RequiredField", { fieldName: t("Profile.NewPassword") })
          )
          .matches(
            /^(?=.*[a-z])(?=.*[0-9])(?=.{8,})/,
            "Must Contain 8 Characters, One Lowercase"
          ),
      })
    ),
  });

  const submitChange = (data) => {
    changePassword({
      old_password: data.old_password,
      new_password: data.new_password,
    }).then((res) => {
      if (res.data.status === 200) {
        toast.success(t("ToastMessage.SuccessChangePassword"));
        setOpen(false);
      }
    });
  };
  return (
    <Box className="flex gap-6 flex-col w-full my-5">
      <TextField
        {...register("old_password")}
        className="w-full"
        label={t("Profile.OldPassword")}
        type="password"
        error={!!errors?.old_password}
        helperText={errors.old_password?.message}
      />
      <TextField
        {...register("new_password")}
        className="w-full"
        label={t("Profile.NewPassword")}
        type="password"
        error={!!errors?.new_password}
        helperText={errors.new_password?.message}
      />
      <Button
        onClick={handleSubmit(submitChange)}
        sx={{
          backgroundColor: "var(--primary-color)",
          color: "var(--color-white)",
        }}
      >
        {t("Labels.Save")}
      </Button>
    </Box>
  );
}
