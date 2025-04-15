import React, { useEffect, useState } from "react";
import ConditionsCard from "../../components/Conditions/ConditionsCard";
import ConditionItem from "../../components/Conditions/ConditionItem";
import { Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { BloodtypeOutlined } from "@mui/icons-material";

export default function HeartConditions() {
  const location = useLocation();
  const { t } = useTranslation();
  const [allData, setAllData] = useState([]);
  const { image, title, data } = location.state;
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div className="px-3 pt-16 flex flex-col justify-center gap-2">
      <ConditionItem image={image} title={title} data={[]} />
      <Typography textAlign={"center"}>{t("Profile.Condition")}</Typography>
      <ConditionsCard
        data={data.bloodPressure}
        title={t("Health.Blood")}
        icon={<BloodtypeOutlined />}
        chart="blood"
      />
      <ConditionsCard
        data={data.bloodOxygen}
        title={t("Health.Oxygen")}
        icon={<BloodtypeOutlined />}
        chart="oxygen"
      />
      <ConditionsCard
        data={data.bloodSugar}
        title={t("Health.Glucose")}
        icon={<BloodtypeOutlined />}
        chart="glucose"
      />
      <ConditionsCard
        data={data.heartRate}
        title={t("Health.HeartRate")}
        icon={<BloodtypeOutlined />}
        chart="heart"
      />
      <ConditionsCard
        data={data.cholestrol}
        title={t("Health.Cholestrol")}
        icon={<BloodtypeOutlined />}
        chart="cholestrol"
      />
      {/* <ConditionsCard
        data={data.bmi}
        title={t("Health.Bmi")}
        icon={<BloodtypeOutlined />}
      />
      <ConditionsCard
        data={data.weight}
        title={t("Health.Weight")}
        icon={<BloodtypeOutlined />}
      />  */}
    </div>
  );
}
