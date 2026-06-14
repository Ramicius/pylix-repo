"use client";
import React from "react";
import {Doughnut as DoughnutChart} from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

type Donughnutprops = {
    labels: string[];
    values: number[];
    colors: string[];
    hovercolors: string[];
};


const TokensPieChart: React.FC<Donughnutprops> = ({labels, values, colors, hovercolors}) => {
    const data = {
        labels,
        datasets:[
            {
                data: values,
                backgroundColor: colors,
                hoverBackgroundColor: hovercolors,
                borderRadius: 5,
            },
        ],
    };
    return <DoughnutChart data={data} />;
};

export default TokensPieChart;