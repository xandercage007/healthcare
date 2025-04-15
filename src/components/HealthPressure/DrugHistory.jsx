import React, { useState } from "react";
import {
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Typography,
  MenuItem,
  IconButton,
  Paper,
  Box,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import { useCreateDrugHistoryMutation } from "./endpoints";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

const diabetesMedicineOptions = ["oral", "insulin", "both"];

export default function DrugHistory({ setOpen }) {
  const [createDrug] = useCreateDrugHistoryMutation();
  const { t } = useTranslation();
  const [form, setForm] = useState({
    is_medicine_allergic: false,
    medicine_allergic_types: [""],
    medicine_use_history: [""],
    is_drug_history: false,
    drug_use_history: [
      {
        drug_type: "",
        use_period: "",
        daily_consumption: "",
        date_of_departure: "",
      },
    ],
    is_contraceptives_history: false,
    medicine_for_diabetes: "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleArrayChange = (field, index, value) => {
    const newArr = [...form[field]];
    newArr[index] = value;
    handleChange(field, newArr);
  };

  const handleDrugChange = (index, key, value) => {
    const newDrugs = [...form.drug_use_history];
    newDrugs[index][key] = value;
    handleChange("drug_use_history", newDrugs);
  };
  const submitData = () => {
    setOpen(false);
    createDrug(form).then(
      (res) =>
        res.data.status === 201 ||
        (res.data.status === 200 &&
          toast.success(t("ToastMessage.SuccessSaved")))
    );
  };

  return (
    <Paper elevation={0} className="">
      <Box display="flex" flexDirection="column" gap={2}>
        {/* <FormControlLabel
          control={
            <Checkbox
              checked={form.is_medicine_allergic}
              onChange={(e) =>
                handleChange("is_medicine_allergic", e.target.checked)
              }
            />
          }
          label={t("Health.AreYouAllergic")}
        />

        {form.is_medicine_allergic &&
          form.medicine_allergic_types.map((type, index) => (
            <TextField
              key={`allergy-${index}`}
              label={t("Health.AllergicType")}
              value={type}
              onChange={(e) =>
                handleArrayChange(
                  "medicine_allergic_types",
                  index,
                  e.target.value
                )
              }
            />
          ))}

        <Typography variant="subtitle1">
          {t("Health.MedicineHistory")}
        </Typography> */}

        {/* {form.medicine_use_history.map((med, index) => (
          <TextField
            key={`med-history-${index}`}
            label={t("Health.UsedMedicine")}
            value={med}
            onChange={(e) =>
              handleArrayChange("medicine_use_history", index, e.target.value)
            }
          />
        ))} */}

        <FormControlLabel
          control={
            <Checkbox
              checked={form.is_drug_history}
              onChange={(e) =>
                handleChange("is_drug_history", e.target.checked)
              }
            />
          }
          label={t("Health.DrugUsedHistory")}
        />

        {form.is_drug_history &&
          form.drug_use_history.map((drug, index) => (
            <Box
              key={`drug-${index}`}
              display="flex"
              flexDirection="column"
              gap={3}
            >
              {/* <TextField
                label={t("Health.DrugType")}
                value={drug.drug_type}
                onChange={(e) =>
                  handleDrugChange(index, "drug_type", e.target.value)
                }
              />
              <TextField
                label={t("Health.UsePeriod")}
                value={drug.use_period}
                onChange={(e) =>
                  handleDrugChange(index, "use_period", e.target.value)
                }
              /> */}
              <TextField
                type="number"
                label={t("Health.DailyConsumption")}
                value={drug.daily_consumption}
                onChange={(e) =>
                  handleDrugChange(index, "daily_consumption", e.target.value)
                }
              />
              {/* <TextField
                label={t("Health.DateDeparture")}
                type="date"
                InputLabelProps={{ shrink: true }}
                value={drug.date_of_departure}
                onChange={(e) =>
                  handleDrugChange(index, "date_of_departure", e.target.value)
                }
              /> */}
            </Box>
          ))}

        {/* <FormControlLabel
          control={
            <Checkbox
              checked={form.is_contraceptives_history}
              onChange={(e) =>
                handleChange("is_contraceptives_history", e.target.checked)
              }
            />
          }
          label="Do you have a history of using contraceptives?"
        />

        {form.is_contraceptives_history && (
          <TextField
            type="number"
            label="Years of Contraceptive Use"
            value={form.contraceptives_years}
            onChange={(e) =>
              handleChange("contraceptives_years", e.target.value)
            }
          />
        )}

        <TextField
          select
          label="Medicine for Diabetes"
          value={form.medicine_for_diabetes}
          onChange={(e) =>
            handleChange("medicine_for_diabetes", e.target.value)
          }
        >
          {diabetesMedicineOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField> */}

        <Button
          variant="contained"
          sx={{ backgroundColor: "var(--primary-color)" }}
          onClick={submitData}
        >
          {t("Labels.Submit")}
        </Button>
      </Box>
    </Paper>
  );
}
