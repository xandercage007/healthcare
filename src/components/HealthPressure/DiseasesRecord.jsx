import React, { useState } from "react";
import {
  Typography,
  Paper,
  Box,
  TextField,
  Switch,
  FormControlLabel,
  Stack,
  Button,
} from "@mui/material";
import { useCreateDisasesMutation } from "./endpoints";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

export default function DiseasesRecord({ onSubmit, setOpen }) {
  const [createDisases] = useCreateDisasesMutation();
  const { t } = useTranslation();
  const conditionFields = [
    { key: "type_1_diabetes", label: t("Health.Type1Diabetes") },
    { key: "type_2_diabetes", label: t("Health.Type2Diabetes") },
    // { key: "gestational_diabetes", label: "Gestational Diabetes" },
    { key: "hypertension", label: t("Health.Hypertension") },
    // { key: "blood_lipid_disorder", label: "Blood lipid disorder (Dyslipidemia)" },
    // { key: "cancer", label: "Cancer" },
    // { key: "thyroid_disorder", label: "Thyroid disorder" },
    // { key: "kidney_disease", label: "Kidney Disease" },
    // { key: "respiratory_diseases", label: "Respiratory Diseases" },
    // { key: "kidney_stone", label: "Kidney Stone" },
    // { key: "obesity_and_overweight", label: "Obesity and Overweight" },
    // { key: "varicose", label: "Varicose" },
    // { key: "anemia", label: "Anemia" },
    // { key: "epilepsy", label: "Epilepsy" },
    // { key: "prostate_enlargement", label: "Prostate Enlargement" },
    // { key: "ms", label: "MS" },
    // { key: "migraine", label: "Migraine" },
    // { key: "hepatitis_b", label: "Hepatitis B" },
    // { key: "hepatitis_c", label: "Hepatitis C" },
    // { key: "hiv", label: "HIV" },
    // { key: "diabetic_foot_ulcer", label: "Diabetic foot ulcer" },
    // { key: "diabetic_eye_problem", label: "Diabetic Eye problem" },
    // { key: "diabetic_kidney_problem", label: "Diabetic kidney problem" },
    // { key: "diabetic_hospitalization", label: "Diabetic Hospitalization" },
    // { key: "premature_stroke", label: "Premature Stroke" },
    { key: "stroke", label: t("Health.HadYouStroke") },
  ];
  const [form, setForm] = useState(() => {
    const initialState = {};
    conditionFields.forEach(({ key }) => {
      initialState[key] = false;
      initialState[`${key}_diagnosis_date`] = null;
    });
    return initialState;
  });

  const handleChange = (key) => (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({
      ...prev,
      [key]: value instanceof Date ? moment(value).format("YYYY-MM-DD") : value,
    }));
  };

  const handleSubmit = () => {
    setOpen(false);
    createDisases(form)
      .then(
        (res) =>
          res.data?.status !== 401 &&
          toast.success(t("ToastMessage.SuccessSaved"))
      )
      .catch((res) => {});
  };

  return (
    <Paper elevation={0} sx={{ borderRadius: 4 }}>
      <Typography variant="h6" mb={3}>
        {t("Health.ChronicConditionForm")}
      </Typography>
      <Stack spacing={3}>
        {conditionFields.map(({ key, label }) => (
          <React.Fragment key={key}>
            <FormControlLabel
              control={
                <Switch checked={form[key]} onChange={handleChange(key)} />
              }
              label={label}
            />
            {form[key] && (
              <TextField
                label={`${label} ${t("Health.DiagnosisDate")}`}
                type="date"
                value={form[`${key}_diagnosis_date`]}
                onChange={handleChange(`${key}_diagnosis_date`)}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />
            )}
          </React.Fragment>
        ))}
        <Box textAlign="right">
          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{ backgroundColor: "var(--primary-color)" }}
          >
            {t("Labels.Submit")}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
