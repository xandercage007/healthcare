import { Lock } from "@mui/icons-material";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch, useSelector } from "react-redux";
import { useCheckTokenMutation, useInitUserMutation } from "./endpoints";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet.tsx";
import { useGetUserInfoFetchMutation } from "../profile/endpoints";
import { isAuthAction } from "../../slices/authSlice";
export default function Information() {
  const { t } = useTranslation();
  const [gender, setGender] = useState("male");
  const [open, setOpen] = useState(false);
  const [agree, setAgree] = useState(false);
  const [getUser] = useGetUserInfoFetchMutation();
  const [checkToken] = useCheckTokenMutation();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [initUser] = useInitUserMutation();
  const { profile } = useSelector((state) => state.auth);
  const schema = yup
    .object({
      first_name: yup.string().required(),
      last_name: yup.string().required(),
      month: yup.string().required().min(2, "Example 01"),
      day: yup.string().required().min(2, "Example 01"),
      year: yup.string().required().max(4, "Example 1998"),
    })
    .required();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const SquareRadio = (props) => (
    <Radio
      required
      {...props}
      icon={<CheckBoxOutlineBlankIcon />}
      checkedIcon={<CheckBoxIcon />}
    />
  );
  const registerHandler = (data) => {
    if (agree) {
      initUser({
        profile: {
          ...data,
          contracting_party_center_id: 1,
          gender,
          birthdate: `${data.year}-${data.month}-${data.day}`,
        },
      })
        .then((res) => {
          console.log(res);

          if (res.data.status === 200 || res.data.status === 201) {
            toast.success(t("ToastMessage.SuccessRegister"), {
              onClose: () => {
                nav("/profile");
              },
            });
          } else if (res.data.status === 401) {
            localStorage.clear();
            nav("/login", { replace: true });
          }
        })
        .catch((res) => {
          console.log(res);
        });
    } else {
      toast.error(t("Errors.TermsNotAgree"));
    }
  };
  useEffect(() => {
    getUser().then((res) => {
      console.log(res);

      if (res.data?.data.first_name !== "" && res.data?.data.last_name !== "") {
        // nav("/", { replace: true });
      } else if (res.data.status === 401) {
        localStorage.clear();
        nav("/login", { replace: true });
      }
    });
    checkToken({ refresh: localStorage.getItem("refresh") }).then((res) => {
      if (res.data.status === 200) {
        localStorage.setItem("token", res.data.data.access);
      }
    });
  }, []);
  return (
    <div className="relative h-full flex flex-col">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom">
          <h2 className="text-xl font-bold">{t("Profile.Terms")}</h2>
          <div className="mt-2 text-gray-600">
            {t("General.TermsAndConditions")}
          </div>
        </SheetContent>
      </Sheet>
      <Box
        sx={{
          margin: "auto",
          mt: 5,
          p: 3,
          textAlign: "center",
        }}
      >
        <Box
          sx={{
            background: "var(--primary-color)",
            color: "#fff",
            padding: "10px 0",
            borderTopRightRadius: "1rem",
            borderTopLeftRadius: "1rem",
            mb: 2,
          }}
        >
          <Typography variant="h6">{t("Labels.RegisterForm")}</Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <TextField
            {...register("first_name")}
            fullWidth
            label={t("Profile.FirstName")}
            variant="outlined"
            required
          />
          <TextField
            {...register("last_name")}
            fullWidth
            label={t("Profile.LastName")}
            variant="outlined"
            required
          />

          <Box className="flex gap-5 items-center">
            <Typography fontWeight={700}>{t("Profile.Gender")}</Typography>
            <RadioGroup
              row
              defaultValue="male"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <FormControlLabel
                value="male"
                control={<SquareRadio />}
                label="Male"
              />
              <FormControlLabel
                value="female"
                control={<SquareRadio />}
                label="Female"
              />
            </RadioGroup>
          </Box>

          <Box sx={{ display: "flex", gap: 1 }}>
            <TextField
              {...register("day")}
              type="tel"
              label="Day"
              variant="outlined"
              sx={{ flex: 1 }}
              required
              error={!!errors.day}
              helperText={errors.day?.message}
            />
            <TextField
              {...register("month")}
              type="tel"
              label="Month"
              variant="outlined"
              sx={{ flex: 1 }}
              required
              error={!!errors.month}
              helperText={errors.month?.message}
            />
            <TextField
              {...register("year")}
              type="tel"
              label="Year"
              variant="outlined"
              sx={{ flex: 1 }}
              required
              error={!!errors.year}
              helperText={errors.year?.message}
            />
          </Box>

          {/* <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
          /> */}

          <FormControlLabel
            control={
              <Checkbox
                onChange={(e) => setAgree(e.target.checked)}
                value={agree}
              />
            }
            label={
              <Typography variant="body2">
                {t("Labels.AgreeWith")}{" "}
                <a onClick={(e) => setOpen(true)} href="#">
                  {t("Profile.Terms")}
                </a>
              </Typography>
            }
          />

          <Button
            onClick={handleSubmit(registerHandler)}
            fullWidth
            variant="outlined"
            sx={{
              background: "var(--primary-color)",
              color: "#fff",
              borderRadius: "20px",
              padding: "10px 0",
            }}
          >
            {t("Labels.CreateAccount")}
          </Button>
        </Box>
      </Box>
    </div>
  );
}
