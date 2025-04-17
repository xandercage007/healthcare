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

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function CHDBarChart({ data }) {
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
    "is_use_anti_hypertensive_medication",
  ];

  const features =
    typeof data?.feature_contributions !== "object"
      ? []
      : Object.entries(data?.feature_contributions);

  const labels = features.map(([key]) => labelMap[key] || key);
  const values = features.map(([, val]) => Math.abs(val.absolute_impact));
  const colors = features.map(([, val]) =>
    val.direction === "Increase"
      ? "rgba(59, 130, 246, 0.8)"
      : "rgba(239, 68, 68, 0.8)"
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "",
        data: values,
        backgroundColor: colors,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const direction = features[ctx.dataIndex][1].direction;
            const value = features[ctx.dataIndex][1].absolute_impact.toFixed(2);
            return `${direction} (${value})`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "",
        },
        ticks: {
          maxRotation: 90,
          minRotation: 90,
        },
      },
      y: {
        title: {
          display: true,
          text: "",
        },
        beginAtZero: true,
      },
    },
  };

  useEffect(() => {}, []);
  return (
    <div
      className="max-w-5xl mx-auto p-1 bg-white rounded-xl shadow-[0px_0px_10px_rgba(0,0,0,.2)]"
      style={{ height: "300px", width: "100%" }}
    >
      <h2 className="text-xl font-semibold mb-1 text-center"></h2>
      <Bar
        data={chartData}
        options={{ ...options, maintainAspectRatio: false }}
      />
    </div>
  );
}
