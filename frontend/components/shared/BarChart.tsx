"use client";
import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
    ChartOptions,
    ActiveElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type BarChartProps = {
    labels: string[];
    allocated: number[];
    distributed: number[];
    allocatedColors?: string[];
    distributedColors?: string[];
    allocatedTitle: string;
    distributedTitle: string;
    stacked?: boolean;
    onBarClick: (index: number) => void;
};

export default function BarChart({ labels, allocated, distributed, allocatedColors, distributedColors, allocatedTitle = "Allocated", distributedTitle = "Distributed", stacked = true, onBarClick}: BarChartProps) {
    const data = {
        labels,
        datasets: [
            {
                label: allocatedTitle,
                data: allocated,
                backgroundColor: allocatedColors ?? ["#02399B", "#0C5E21", "#ABAA39", "#7A4780", "#0D6E6C"],
                borderWidth: 1
            },
            {
                label: distributedTitle,
                data: distributed,
                backgroundColor: distributedColors ?? ["#6391F5", "#9AE3A9", "#F4FCA9", "#FCAEFB", "#75FFF6"],
                borderWidth: 1
            },
        ]
    };

    const options: ChartOptions<"bar"> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: "top", labels: { usePointStyle: true, boxWidth: 10, boxHeight: 10, padding: 12 } },
            tooltip: { mode: "index", intersect: false },
        },
        scales: {
            x: { stacked },
            y: { stacked, beginAtZero: true },
        },
        onClick: (_event, elements: ActiveElement[], _chart) => {
            if (!elements) return;
            const index = elements[0].index;
            onBarClick(index)
        }
    };

    return (
        <Bar data={data} options={options}/>
    );
};