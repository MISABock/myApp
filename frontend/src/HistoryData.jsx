import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import Navbar from "./Navbar";
import PageFrame from "./PageFrame";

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
  const name = location.state?.name;


  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // neu: News
  const [news, setNews] = useState([]);
  const [newsLoading, setNewsLoading] = useState(true);
  const [newsError, setNewsError] = useState(null);

  const limitedHistory = history.slice(-365);
  const labels = limitedHistory.map(h => h.date || h.datetime);
  const closePrices = limitedHistory.map(h => h.close);

  const total = labels.length;
  const firstIndex = 0;
  const firstQuarterIndex = Math.floor(total / 4);
  const middleIndex = Math.floor(total / 2);
  const thirdQuarterIndex = Math.floor((total * 3) / 4);
  const lastIndex = total-1;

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
        pointRadius: 0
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
          autoSkip: false,
          callback: (value, index) => {
            if (
              index === firstIndex ||
              index === firstQuarterIndex ||
              index === middleIndex ||
              index === thirdQuarterIndex ||
              index === lastIndex
            ) {
              return labels[index];
            }
            return "";
          }
        },
        grid: {
          color: ctx => {
            const i = ctx.index;
            if (
              i === firstIndex ||
              i === firstQuarterIndex ||
              i === middleIndex ||
              i === thirdQuarterIndex ||
              i === lastIndex
            ) {
              return "rgba(0,0,0,0.1)";
            }
            return "rgba(0,0,0,0)";
          }
        }
      }
    }
  };

  useEffect(() => {
    if (!symbol) {
      setError("Kein Symbol übergeben.");
      setLoading(false);
      setNewsLoading(false);
      return;
    }

    async function loadHistory() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${process.env.REACT_APP_FRONTEND_URL}/api/price/history/${symbol}`,
          { credentials: "include" }
        );

        if (!res.ok) {
          throw new Error("Fehler beim Laden der History.");
        }

        const data = await res.json();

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

    async function loadNews() {
      try {
        setNewsLoading(true);
        setNewsError(null);

        const res = await fetch(
          `${process.env.REACT_APP_FRONTEND_URL}/api/financialNews/${encodeURIComponent(symbol)}`,
          { credentials: "include" }
        );

        if (!res.ok) {
          throw new Error("Fehler beim Laden der News.");
        }

        const data = await res.json();

        // EODHD gibt ein Array von News zurück
        if (Array.isArray(data)) {
          setNews(data);
        } else {
          setNews([]);
          setNewsError("Keine News gefunden oder unerwartetes Format.");
        }
      } catch (e) {
        console.error(e);
        setNewsError(e.message);
      } finally {
        setNewsLoading(false);
      }
    }

    loadHistory();
    loadNews();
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
        <h1 style={{ textAlign: "center" }}>{name}</h1>
        <p>Lade Kursverlauf...</p>
      </div>
    );
  }

  return (
    <div>
      <Navbar id={id} />
      <PageFrame>
        <div style={{ 
          maxWidth: "900px",
          margin: "40px auto", 
          padding: "20px",      
         }}
          
        >
          <h1 style={{ textAlign: "center" }}>{name}</h1>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {!error && history.length === 0 && (
            <p>Keine History Daten gefunden.</p>
          )}

          {!error && history.length > 0 && (
            <div>
              <div
                style={{
                  marginTop: "20px",
                  background: "white",
                  padding: "20px",
                  borderRadius: "8px",
                  textAlign: "center"
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    width: "100%",
                    maxWidth: "800px"
                  }}
                >
                  <Line
                    data={chartData}
                    options={chartOptions}
                  />
                </div>
              </div>
            </div>
          )}

          <div style={{ marginTop: "40px" }}>
            <h2 style={{ marginBottom: "16px" }}>
              Finanznachrichten zu {symbol}
            </h2>

            {newsLoading && <p>News werden geladen...</p>}

            {newsError && (
              <p style={{ color: "red" }}>
                {newsError}
              </p>
            )}

            {!newsLoading && !newsError && news.length === 0 && (
              <p>Keine News gefunden.</p>
            )}

            {!newsLoading && !newsError && news.length > 0 && (
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "3px"
                }}
              >
                {news.map((n, index) => (
                  <li
                    key={index}
                    style={{
                      padding: "10px 0",
                      borderBottom: "1px solid #e1e1e1"
                    }}
                  >
                    <a
                    href={n.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#1d4ed8", fontWeight: "500", textDecoration: "none" }}
                    >
                    {n.title}
                    </a>

                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </PageFrame>
    </div>
  );
}
