"use client";

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  ChartOptions,
  Legend,
  LinearScale,
  TooltipItem,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type RevenuePoint = {
  label: string;
  value: number;
};

type RevenueBarChartProps = {
  title?: string;
  points: RevenuePoint[];
};

export default function RevenueBarChart({
  title = "Ingresos total",
  points,
}: RevenueBarChartProps) {  
  const data = {
    labels: points.map((point) => point.label),
    datasets: [
      {
        label: "Ingresos",
        data: points.map((point) => point.value),
        backgroundColor: "rgba(14, 165, 233, 0.75)",
        borderColor: "rgba(14, 165, 233, 1)",
        borderWidth: 1,
        borderRadius: 2,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<"bar">) => {
            const value = context.parsed.y ?? 0;
            return `USD ${value.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (tickValue: string | number) => `USD ${tickValue}`,
        },
      },
    },
  };

  return (
    <section className=" border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">Vista de los ultimos 6 meses.</p>
      <div className="mt-4 h-72">
        <Bar data={data} options={options} />
      </div>
    </section>
  );
}
