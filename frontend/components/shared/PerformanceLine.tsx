"use client";
import { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Filler,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

export default function PerformanceLine({initialData}:{initialData:number[]}) {
    const [data, setdata] = useState<(number | null)[]>([initialData[0]]);

    useEffect(() => {
        let i = 1;
        // const id = setInterval(() => {
        //     setdata(initialData.slice(0, i+1));
        //     i += 1;
        //     if (i >= initialData.length) clearInterval(id);
        // }, 600000);
        // return () => clearInterval(id);

        setdata([Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1]);
    }, [initialData]);

    return (
        <div className="w-full h-full">
            <Line
                data={{
                    labels: data.map((_, i) => i),
                    datasets: [
                        {
                            data,
                            borderColor: "#0C2BFF",
                            borderWidth: 4,
                            tension: 0.2,
                            pointRadius: 5,
                            pointHoverRadius: 6,
                            pointHitRadius: 12,
                            pointBackgroundColor: "#2783FC",
                            pointBorderColor: "#2D2B63",
                            pointBorderWidth: 2,
                            pointStyle: "circle",
                            spanGaps: false,
                            fill: true,
                            backgroundColor: "rgba(12, 43, 255, 0.15)"
                        },
                    ],
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {legend: {display: false}, tooltip: {enabled: true, mode: "nearest", intersect: true, callbacks:{title: () => "", label: (ctx) => `${ctx.parsed.y}`}}, filler: {propagate: false}},
                    scales: {x: {display:true}, y: {display:true}},
                    animation: {duration: 200, easing: "easeInOutSine"},
                }}
            />
        </div>
    );
}