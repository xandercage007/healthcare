import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { t } from "i18next";
import { useTranslation } from "react-i18next";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CHDPiChart({ contributions }) {
  const { t } = useTranslation();
  const includeOnlynot = ["gender", "education"];
  const increased = contributions?.feature_contributions
    ? Object.entries(contributions?.feature_contributions)
        .filter(([_, value]) => value.direction === "Increase")
        .filter(([key]) => !includeOnlynot.includes(key))
    : [];

  const totalRisk = increased.reduce(
    (sum, [_, val]) => sum + val.contribution_to_risk,
    0
  );

  const labels = increased.map(([key]) => key.replaceAll("_", " "));
  const values = increased.map(([_, val]) =>
    ((val.contribution_to_risk / totalRisk) * 100).toFixed(2)
  );

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#3b82f6",
          "#a855f7",
          "#10b981",
          "#f59e0b",
          "#ef4444",
          "#6366f1",
          "#ec4899",
          "#14b8a6",
          "#8b5cf6",
          "#f43f5e",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.raw}%`,
        },
      },
    },
  };

  return (
    <div className="w-full mx-auto p-4 bg-white rounded-xl shadow">
      <h2 className="text-center text-lg font-semibold mb-2">
        {t("Health.RiskFactorContribution")} ({totalRisk.toFixed(2)}%)
      </h2>
      <Pie data={data} options={options} />
    </div>
  );
}
