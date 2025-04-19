import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CHDPiChart({ contributions }) {
  const systolic =
    contributions?.feature_contributions?.systolic_blood_pressure
      ?.contribution_to_risk || 0;
  const diastolic =
    contributions?.feature_contributions?.diastolic_blood_pressure
      ?.contribution_to_risk || 0;

  const data = {
    labels: ["Systolic BP", "Diastolic BP"],
    datasets: [
      {
        data: [systolic, diastolic],
        backgroundColor: ["#3b82f6", "#a855f7"],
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
          label: (ctx) => `${ctx.label}: ${ctx.raw.toFixed(2)}`,
        },
      },
    },
  };

  return (
    <div
      className=" mx-auto p-4 bg-white rounded-xl shadow-[0px_0px_10px_rgba(0,0,0,.2)]"
      style={{ width: "100%", height: "300px" }}
    >
      <Pie data={data} options={{ ...options, maintainAspectRatio: false }} />
    </div>
  );
}
