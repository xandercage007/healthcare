// components/RiskImpactBarChart.jsx

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { useTranslation } from "react-i18next";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function CHDBarChart({ data }) {
  const { t } = useTranslation();
  const labelMap = {
    gender: "Gender",
    total_cholesterol: "Total Cholesterol",
    age: "Age",
    systolic_blood_pressure: "Systolic BP",
    diastolic_blood_pressure: "Diastolic BP",
    is_smoking: "Smoker",
    cigarettes_per_day: "Cigarettes/Day",
    body_mass_index: "BMI",
    is_diabetic: "Diabetic",
    is_use_anti_hypertensive_medication: "Antihypertensive Meds",
    heart_rate: "Heart Rate",
    blood_glucose_level: "Blood Glucose",
    education: "Education Level",
    is_had_stroke: "Had Stroke",
    is_hypertensive: "Hypertensive",
  };

  const includeOnly = [
    "total_cholesterol",
    "age",
    "systolic_blood_pressure",
    "diastolic_blood_pressure",
    "cigarettes_per_day",
    "heart_rate",
    "blood_glucose_level",
    "is_smoking",
    "cigarettes_per_day",
    "body_mass_index",
    "is_diabetic",
    "is_use_anti_hypertensive_medication",
    "heart_rate",
    "blood_glucose_level",
    "is_had_stroke",
    "is_hypertensive",
  ];

  const features =
    typeof data?.feature_contributions !== "object"
      ? []
      : Object.entries(data?.feature_contributions)
          .filter(([key]) => includeOnly.includes(key))
          .sort((a, b) => {
            // Sort first by direction, then by absolute_impact descending
            const dirA = a[1].direction === "Increase" ? 0 : 1;
            const dirB = b[1].direction === "Increase" ? 0 : 1;
            if (dirA !== dirB) return dirA - dirB;
            return (
              Math.abs(b[1].absolute_impact) - Math.abs(a[1].absolute_impact)
            );
          });

  const labels = features.map(([key]) => labelMap[key] || key);
  const values = features.map(([, val]) => Math.abs(val.absolute_impact));
  const colors = features.map(
    ([, val]) =>
      val.direction === "Increase"
        ? "rgba(239, 68, 68, 0.8)" // 🔴 Red for Increase
        : "rgba(59, 130, 246, 0.8)" // 🔵 Blue for Decrease
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: t("Health.AbsoluteImpact"),
        data: values,
        backgroundColor: colors,
        borderRadius: 6,
        barThickness: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const val = features[ctx.dataIndex][1];
            return `${val.direction} (${val.absolute_impact.toFixed(2)})`;
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          autoSkip: false,
          maxRotation: 90,
          minRotation: 90,
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: false,
          text: t("Health.AbsoluteImpact"),
        },
      },
    },
  };

  useEffect(() => {}, []);

  return (
    <div
      className="max-w-5xl p-1 bg-white rounded-xl shadow-[0px_0px_10px_rgba(0,0,0,.2)] "
      style={{ height: "380px", width: "100%" }}
    >
      <Bar data={chartData} options={options} width={"100%"} height={"300px"} />
    </div>
  );
}
