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
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { useInitUserMutation } from "./endpoints";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
export default function Information() {
  const { t } = useTranslation();
  const [gender, setGender] = useState("male");
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [initUser] = useInitUserMutation();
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
    console.log({
      ...data,
      gender,
      birthdate: `${data.year}-${data.month}-${data.day}`,
    });

    initUser({
      profile: {
        ...data,
        contracting_party_center_id: 1,
        gender,
        birthdate: `${data.year}-${data.month}-${data.day}`,
      },
    })
      .then((res) => {
        res.data.status == 200 &&
          toast.success("Registration successfuly", {
            onClose: () => {
              nav("/profile");
            },
          });
      })
      .catch((res) => {
        console.log(res);
      });
  };
  return (
    <div className="relative h-full flex flex-col">
      {/* <svg
        className="fixed top-0 h-52"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#0065F9"
          fillOpacity="1"
          d="M0,224L48,234.7C96,245,192,267,288,240C384,213,480,139,576,96C672,53,768,43,864,42.7C960,43,1056,53,1152,85.3C1248,117,1344,171,1392,197.3L1440,224L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        ></path>
      </svg> */}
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
          <Typography variant="h6">Registration form</Typography>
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
              <FormControlLabel
                value="other"
                control={<SquareRadio />}
                label="other"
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
            control={<Checkbox defaultChecked />}
            label={
              <Typography variant="body2">
                Agree with <a href="#">Terms & Conditions</a>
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
            Create account
          </Button>
        </Box>
      </Box>
    </div>
  );
}
