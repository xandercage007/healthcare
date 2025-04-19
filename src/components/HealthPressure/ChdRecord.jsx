import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Divider,
  Chip,
  Stack,
  Button,
} from "@mui/material";
import { useCreateCHDMutation } from "./endpoints";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const educationOptions = [
  { value: 0, label: "Illiterate" },
  { value: 1, label: "Incomplete high school or less" },
  { value: 2, label: "Diploma" },
  {
    value: 3,
    label: "Associate degree or Technical & Vocational Organization",
  },
  { value: 4, label: "Bachelor or more" },
];

export default function ChdRecord({ onSubmit }) {
  const [createChd] = useCreateCHDMutation();
  const { t } = useTranslation();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile_number: "",
    is_male: true,
    age: "",
    education: "",
    is_smoking: false,
    cigarettes_per_day: "",
    is_use_anti_hypertensive_medication: false,
    is_had_stroke: false,
    is_hypertensive: false,
    is_diabetic: false,
    total_cholesterol: "",
    systolic_blood_pressure: "",
    diastolic_blood_pressure: "",
    body_mass_index: "",
    heart_rate: "",
    blood_glucose_level: "",
  });

  const handleChange = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // onSubmit?.(form);
    createChd(form)
      .then((res) => {
        res.data.status === 200
          ? toast.success(t("ToastMessage.SuccessProfileUpdated"))
          : toast.error(res.data.data.message);
      })
      .catch((res) => {
        toast.error(res.response.message);
      });
  };

  return (
    <Paper elevation={0} sx={{ p: 4, borderRadius: 4 }}>
      <Typography variant="h6" mb={3}>
        Fill Personal & Health Information
      </Typography>

      <Stack spacing={3}>
        <TextField
          label="First Name"
          value={form.first_name}
          onChange={handleChange("first_name")}
          fullWidth
          required
        />
        <TextField
          label="Last Name"
          value={form.last_name}
          onChange={handleChange("last_name")}
          fullWidth
          required
        />
        <TextField
          label="Email"
          value={form.email}
          onChange={handleChange("email")}
          fullWidth
        />

        <FormControlLabel
          control={
            <Switch checked={form.is_male} onChange={handleChange("is_male")} />
          }
          label={form.is_male ? "Male" : "Female"}
        />

        <TextField
          label="Age"
          type="number"
          value={form.age}
          onChange={handleChange("age")}
          fullWidth
          required
        />

        <TextField
          select
          label="Education"
          value={form.education}
          onChange={handleChange("education")}
          fullWidth
          required
        >
          {educationOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <FormControlLabel
          control={
            <Switch
              checked={form.is_smoking}
              onChange={handleChange("is_smoking")}
            />
          }
          label="Is Smoking"
        />

        {form.is_smoking && (
          <TextField
            label="Cigarettes Per Day"
            type="number"
            value={form.cigarettes_per_day}
            onChange={handleChange("cigarettes_per_day")}
            fullWidth
          />
        )}

        <FormControlLabel
          control={
            <Switch
              checked={form.is_use_anti_hypertensive_medication}
              onChange={handleChange("is_use_anti_hypertensive_medication")}
            />
          }
          label="Uses Anti-Hypertensive Meds"
        />

        <FormControlLabel
          control={
            <Switch
              checked={form.is_had_stroke}
              onChange={handleChange("is_had_stroke")}
            />
          }
          label="Had Stroke"
        />

        <FormControlLabel
          control={
            <Switch
              checked={form.is_hypertensive}
              onChange={handleChange("is_hypertensive")}
            />
          }
          label="Is Hypertensive"
        />

        <FormControlLabel
          control={
            <Switch
              checked={form.is_diabetic}
              onChange={handleChange("is_diabetic")}
            />
          }
          label="Is Diabetic"
        />

        <TextField
          label="Total Cholesterol"
          type="number"
          value={form.total_cholesterol}
          onChange={handleChange("total_cholesterol")}
          fullWidth
        />

        <TextField
          label="Systolic Blood Pressure"
          type="number"
          value={form.systolic_blood_pressure}
          onChange={handleChange("systolic_blood_pressure")}
          fullWidth
        />

        <TextField
          label="Diastolic Blood Pressure"
          type="number"
          value={form.diastolic_blood_pressure}
          onChange={handleChange("diastolic_blood_pressure")}
          fullWidth
        />

        <TextField
          label="Body Mass Index (BMI)"
          type="number"
          value={form.body_mass_index}
          onChange={handleChange("body_mass_index")}
          fullWidth
        />

        <TextField
          label="Heart Rate"
          type="number"
          value={form.heart_rate}
          onChange={handleChange("heart_rate")}
          fullWidth
        />

        <TextField
          label="Blood Glucose Level"
          type="number"
          value={form.blood_glucose_level}
          onChange={handleChange("blood_glucose_level")}
          fullWidth
        />

        <Button
          sx={{
            backgroundColor: "var(--primary-color)",
            color: "var(--text-primary)",
          }}
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Stack>
    </Paper>
  );
}
