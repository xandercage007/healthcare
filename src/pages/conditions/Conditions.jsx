import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ConditionItem from "../../components/Conditions/ConditionItem";
import { Typography } from "@mui/material";
import ConditionsCard from "../../components/Conditions/ConditionsCard";
import { useTranslation } from "react-i18next";
import { BloodtypeOutlined } from "@mui/icons-material";

export default function Conditions() {
  const location = useLocation();
  const { t } = useTranslation();
  const [allData, setAllData] = useState([]);
  const { image, title, data } = location.state;
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="px-3 flex flex-col justify-center gap-2">
      <ConditionItem image={image} title={title} data={[]} />
      <Typography textAlign={"center"}>{t("Profile.Condition")}</Typography>
      <ConditionsCard
        data={data.bloodPressure}
        title={t("Health.Blood")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.bloodOxygen}
        title={t("Health.Oxygen")}
        icon={<BloodtypeOutlined />}
        chart={"oxygen"}
      />
      <ConditionsCard
        data={data.bloodSugar}
        title={t("Health.Glucose")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.heartRate}
        title={t("Health.HeartRate")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.cholestrol}
        title={t("Health.Cholestrol")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.bmi}
        title={t("Health.Bmi")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.weight}
        title={t("Health.Weight")}
        icon={<BloodtypeOutlined />}
      />
    </div>
  );
}
