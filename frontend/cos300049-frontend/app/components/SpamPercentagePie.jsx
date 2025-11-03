"use client";
import dynamic from "next/dynamic";

const Plot = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function SpamPercentagePie({ spamChance }) {
    const colours_array = ["red", "green"];

    const pieData = {
        labels: ["Spam", "Not Spam"],
        values: [spamChance, 1.0 - spamChance],
        marker: {colors: colours_array},
        type: "pie",
        name: "Spam Chance Visualisation"
    }


    return (
        <>
            this is spam percentage pie
            <Plot
                data={[pieData]}
                layout={{
                    width: 700,
                    height: 700,
                    title: "Spam Chance",
                    showlegend: true
                }}
            />
        </>

    );
}