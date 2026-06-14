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
import { getSparklineData } from "@/lib/actions/coin.actions";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler);

export default function Sparkline({ coinId }: { coinId: string }) {

    const [data, setData] = useState<(number)[]>([0]);
    const [availableData, setAvailableData] = useState<string[] | null>([]);

    useEffect(() => {
        async function getData() {
            const res = await getSparklineData({ coinId, availableData: availableData })

            setData([Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1, Math.random() * (5 - 1) + 1]);

            // if (!res || res.length === 0) {
            //     setData(prev => [...prev, 0]);
            //     return;
            // }

            // setAvailableData((prev) => {
            //     const ids = res.map((tx: any) => tx._id.toString());
            //     return prev ? [...prev, ...ids] : ids;
            // });

            // // add to the start not the end
            // for (let i = 0; i < res.length; i++) {
            //     const next = Number(res[i].amount);
            //     setData(prev => [...prev.slice(-100), next]);
            // }
        }

        if (data.length === 1) {
            getData();
        }
    }, []);

    // run this useEffect every 30 seconds to fetch new data points
    // useEffect(() => {
    //     console.log("Fetching new sparkline data...");
    //     const interval = setInterval(() => {
    //         async function getData() {
    //             const res = await getSparklineData({ coinId: coinId, availableData })

    //             if (!res || res.length === 0) {
    //                 setData(prev => [...prev, 0]);
    //                 return;
    //             }

    //             const ids = res.map((tx: any) => tx._id.toString());

    //             setAvailableData((prev) => {
    //                 if (prev) {
    //                     // only add the ones that don't exist in availableData
    //                     const next = [...prev, ...ids.filter((id:string) => !prev.includes(id))];
    //                     return next;
    //                 } else {
    //                     return ids;
    //                 }
    //             });

    //             for (let i = 0; i < res.length; i++) {
    //                 const next = Number(res[i].amount);
    //                 setData(prev => [...prev.slice(-100), next]);
    //             }
    //         }

    //         getData();
    //     }, 600000);

    //     if (availableData && availableData.length > 0) {
    //         return () => clearInterval(interval);
    //     }
    // }, [availableData, data]);

    const isUp = (data[data.length - 1] ?? 0) >= (data[0] ?? 0);

    //sparkline color
    const lineUpColor = "#22C55E";
    const lineDownColor = "#EF4444";
    const base = isUp ? lineUpColor : lineDownColor;

    //Fading color inside the sparkline
    const topFillerColor = `${base}40`;
    const downFillerColor = `${base}00`;

    return (
        <div className="w-full h-full">
            <Line
                data={{
                    labels: data.map((_, i) => i),
                    datasets: [
                        {
                            data,
                            borderColor: base,
                            borderWidth: 3,
                            tension: 0.4,
                            pointRadius: 0,
                            spanGaps: false,
                            fill: true,
                            backgroundColor: (ctx) => {
                                const { chart } = ctx;
                                const { ctx: c, chartArea } = chart;
                                if (!chartArea) return downFillerColor;
                                const { top, bottom } = chartArea;
                                const gradientColor = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                                gradientColor.addColorStop(0, topFillerColor);
                                gradientColor.addColorStop(1, downFillerColor);
                                return gradientColor;
                            }
                        },
                    ],
                }}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false }, tooltip: { enabled: false }, filler: { propagate: false } },
                    scales: { x: { display: true }, y: { display: true } },
                    animation: false,
                }}
            />
        </div>
    );
}