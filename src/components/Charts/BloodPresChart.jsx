import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import moment from "moment";

// باید ماژول‌ها رو رجیستر کنیم
ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

export default function BloodPresChart({
  data = [],
  chartTitle = "",
  xKey,
  lines = [],
}) {
  const [chartData, setChartData] = useState(null);
  const obj = {
    labels: [],
    datasets: [
      {
        label: "dia",
        data: [],
        borderRadius: 8,
        pointBackgroundColor: "blue",
        tension: 0.4,
      },
      {
        label: "sys",
        data: [],
        borderRadius: 8,
        pointBackgroundColor: "red",
        tension: 0.4,
      },
    ],
  };
  useEffect(() => {
    const uniqueData = data.reduce(
      (acc, item) => {
        const date = moment(item.measured_at).format("YYYY-MM-DD");
        if (!acc.map.has(date)) {
          acc.map.set(date, true);
          acc.result.push(item);
        }
        return acc;
      },
      { map: new Map(), result: [] }
    ).result;
    uniqueData.sort(
      (a, b) => new Date(a.measured_at) - new Date(b.measured_at)
    );
    uniqueData.forEach((item) => {
      console.log(item);

      const date = moment(item.measured_at).format("YYYY-MM-DD");
      obj.labels.push(date);
      obj.datasets[0].data.push(item.diastolic); // dia
      obj.datasets[1].data.push(item.systolic); // sys
    });
    setChartData(obj);
  }, [data]);
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };
  return (
    <div className="w-full mx-auto p-2 bg-white shadow-xl rounded-2xl">
      <h2 className="text-xl font-semibold mb-4 text-center">{chartTitle}</h2>
      {chartData && (
        <Line className="w-full" data={chartData} options={options} />
      )}
    </div>
  );
}
