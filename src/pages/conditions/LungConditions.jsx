import React, { useEffect, useState } from "react";
import ConditionsCard from "../../components/Conditions/ConditionsCard";
import ConditionItem from "../../components/Conditions/ConditionItem";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BloodtypeOutlined } from "@mui/icons-material";
import { Typography, Paper, Box, Divider, Chip, Stack } from "@mui/material";

function InfoRow({ label, value }) {
  return (
    <Box display="flex" justifyContent="space-between" py={0.5}>
      <Typography variant="body2" color="text.secondary">
        {label}:
      </Typography>
      <Typography variant="body2" fontWeight={500}>
        {value || "-"}
      </Typography>
    </Box>
  );
}
export default function LungConditions() {
  const location = useLocation();
  const { t } = useTranslation();
  const [allData, setAllData] = useState([]);
  const { image, title, data } = location.state;
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="px-3 pt-16 flex flex-col justify-center gap-2">
      <ConditionItem image={image} title={title} />
      <Typography textAlign={"center"}>{t("Profile.Condition")}</Typography>
      <Paper
        sx={{
          py: 3,
          px: 2,
          borderRadius: 4,
          boxShadow: "0 0 4px rgba(0,0,0,.5)",
        }}
      >
        <Typography variant="h6" mb={2}></Typography>

        {/* <Divider textAlign="left" sx={{ my: 2 }}>
          <Chip label="Medicine Allergies" variant="outlined" />
        </Divider>
        <InfoRow
          label="Is Allergic"
          value={data?.drugHistory?.is_medicine_allergic ? "Yes" : "No"}
        />
        {data?.drugHistory?.is_medicine_allergic && (
          <Stack spacing={0.5} mt={1}>
            {(data?.drugHistory?.medicine_allergic_types || []).map(
              (item, i) => (
                <InfoRow key={i} label={`Type ${i + 1}`} value={item} />
              )
            )}
          </Stack>
        )} */}

        <Divider textAlign="left" sx={{ my: 2 }}>
          <Chip label={t("Health.MedicineUseHistory")} variant="outlined" />
        </Divider>
        <Stack spacing={0.5}>
          {(data?.drugHistory?.medicine_use_history || []).map((item, i) => (
            <InfoRow key={i} label={`Medicine ${i + 1}`} value={item} />
          ))}
        </Stack>

        <Divider textAlign="left" sx={{ my: 2 }}>
          <Chip label={t("Health.DrugUsedHistory")} variant="outlined" />
        </Divider>
        <InfoRow
          label={t("Health.DrugUsedHistory")}
          value={data?.drugHistory?.is_drug_history ? "Yes" : "No"}
        />
        {data?.drugHistory?.is_drug_history &&
          (data?.drugHistory?.drug_use_history || []).map((drug, i) => (
            <Box key={i} mt={1}>
              <Typography variant="subtitle2">Drug {i + 1}</Typography>
              {/* <InfoRow label="Type" value={drug?.drug_type} />
              <InfoRow label="Period" value={drug?.use_period} /> */}
              <InfoRow
                label={t("Health.DailyConsumption")}
                value={drug?.daily_consumption}
              />
              {/* <InfoRow
                label="Date of Departure"
                value={drug?.date_of_departure}
              /> */}
            </Box>
          ))}

        {/* <Divider textAlign="left" sx={{ my: 2 }}>
          <Chip label="Contraceptives" variant="outlined" />
        </Divider>
        <InfoRow
          label="Used Contraceptives"
          value={data?.drugHistory?.is_contraceptives_history ? "Yes" : "No"}
        />
        {data?.drugHistory?.is_contraceptives_history && (
          <InfoRow
            label="Years of Use"
            value={data?.drugHistory?.contraceptives_years}
          />
        )} */}

        {/* <Divider textAlign="left" sx={{ my: 2 }}>
          <Chip label="Diabetes" variant="outlined" />
        </Divider>
        <InfoRow
          label="Medicine for Diabetes"
          value={data?.drugHistory?.medicine_for_diabetes}
        /> */}
      </Paper>
    </div>
  );
}
