import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Navbar from "./Navbar";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);


export default function HistoryData() {
    const { id } = useParams();
    const location = useLocation();
    const symbol = location.state?.symbol;

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);




    const limitedHistory = history.slice(-365);  // letzte 60 Einträge

    const labels = limitedHistory.map(h => h.date || h.datetime);
    const closePrices = limitedHistory.map(h => h.close);


        // Für die X-Achse der Grafik
    const total = labels.length;
    const firstIndex = 0;
    const firstQuarterIndex = Math.floor(total / 4);
    const middleIndex = Math.floor(total / 2);
    const thirdQuarterIndex = Math.floor((total * 3) / 4)
    const lastIndex = total - 1;



    const chartData = {
        labels: labels,
        datasets: [
            {
                label: symbol + " Kurs",
                data: closePrices,
                borderColor: "rgba(75,192,192,1)",
                backgroundColor: "rgba(75,192,192,0.2)",
                tension: 0.2,
                borderWidth: 2,
                pointRadius: 0,
            }
        ]
    };

    const chartOptions = {
    responsive: true,
    scales: {
        y: {
            ticks: {
                callback: value => value + " USD"
            },
            title: {
                display: true,
                text: "Preis in USD"
            }
        },
        x: {
            ticks: {
                autoSkip: false,   // wir steuern selbst
                callback: (value, index) => {
                    // value = Index bei CategoryScale
                    if (
                        index === firstIndex ||
                        index === firstQuarterIndex ||
                        index === middleIndex ||
                        index === thirdQuarterIndex ||
                        index === lastIndex
                    ) {
                        return labels[index];   // richtiges Datum
                    }
                    return "";                  // sonst nichts anzeigen
                }
            },
            grid: {
                // nur für diese drei Indizes eine sichtbare Linie zeichnen
                color: ctx => {
                    const i = ctx.index;
                    if (
                        i === firstIndex ||
                        i === firstQuarterIndex ||
                        i === middleIndex ||
                        i === thirdQuarterIndex ||
                        i === lastIndex
                    ) {
                        return "rgba(0,0,0,0.1)"; // normale Gridline
                    }
                    return "rgba(0,0,0,0)";       // unsichtbar
                }
            }
        }
    }
};




    useEffect(() => {
        if (!symbol) {
            setError("Kein Symbol übergeben.");
            setLoading(false);
            return;
        }

        async function loadHistory() {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(`http://localhost:8080/api/price/history/${symbol}`, {
                    credentials: "include"
                });

                if (!res.ok) {
                    throw new Error("Fehler beim Laden der History.");
                }

                const data = await res.json();

                // EODHD liefert normalerweise ein Array von Candles
                if (Array.isArray(data)) {
                    setHistory(data);
                } else {
                    setHistory([]);
                    setError("Unerwartetes Datenformat.");
                }

            } catch (e) {
                console.error(e);
                setError(e.message);
            } finally {
                setLoading(false);
            }
        }

        loadHistory();
    }, [symbol]);

    if (!symbol) {
        return (
            <div style={{ padding: "20px" }}>
                <Navbar id={id} />
                <h1>History Daten</h1>
                <p>Kein Symbol übergeben.</p>
            </div>
        );
    }

    if (loading) {
        return (
            <div style={{ padding: "20px" }}>
                <Navbar id={id} />
                <h1>{symbol}</h1>
                <p>Lade Kursverlauf...</p>
            </div>
        );
    }

    return (
        
        <div>
            <Navbar id={id} />

            <div style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
                <h1>{symbol}</h1>

                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                {!error && history.length === 0 && (
                    <p>Keine History Daten gefunden.</p>
                )}

                {!error && history.length > 0 && (
                    <div>
                        <div style={{ marginTop: "20px", background: "white", padding: "20px", borderRadius: "8px" }}>
                            <h2>Kursverlauf</h2>
                        <Line data={chartData} options={chartOptions} />
                        </div>
                    </div>
                )}
            </div>
        </div>
        
    );
}
