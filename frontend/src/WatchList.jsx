import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import PageFrame from "./PageFrame";


export default function WatchList() {

    const { id } = useParams();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Nur Preis laden
    const loadPrice = useCallback(async (symbol) => {
        try {
            const res = await fetch(`${process.env.REACT_APP_FRONTEND_URL}/api/price/${symbol}`, {
                credentials: "include"
            });
            return await res.json();
        } catch (err) {
            console.error("Preis konnte nicht geladen werden:", symbol);
            return null;
        }
    }, []);

    // Watchlist laden
    const loadWatchlist = useCallback(async () => {
        try {
            const res = await fetch(`${process.env.REACT_APP_FRONTEND_URL}/api/watchlist/${id}`, {
                credentials: "include"
            });

            const list = JSON.parse(await res.text());

            // Nur Quote hinzufügen, KEINE History
            const listWithPrices = await Promise.all(
                list.map(async (item) => {
                    if (!item.stock) return { ...item, quote: null };
                    const quote = await loadPrice(item.stock.symbol);
                    return { ...item, quote };
                })
            );

            setItems(listWithPrices);
        } catch (err) {
            console.error("FEHLER Watchlist:", err);
        } finally {
            setLoading(false);
        }
    }, [id, loadPrice]);

    // Löschen eines Eintrags
    const deleteItem = useCallback(async (entryId) => {
        await fetch(`${process.env.REACT_APP_FRONTEND_URL}/api/watchlist/${entryId}`, {
            method: "DELETE",
            credentials: "include"
        });
        loadWatchlist();
    }, [loadWatchlist]);

    useEffect(() => {
        loadWatchlist();
    }, [loadWatchlist]);

    if (loading) {
        return <div style={{ padding: "20px" }}>Lade Watchlist...</div>;
    }

    return (
        <div>
            <Navbar id={id} />
            <PageFrame>
            

            <div style={{ 
                maxWidth: "1000px",
                margin: "40px auto",
                padding: "20px",
                transform: "scale(0.75)",            // kleiner
                transformOrigin: "top center",       // sauber zentriert 
                        
              }}                                    
             >
                <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
                    Deine Watchlist
                </h1>

                {items.length === 0 && (
                    <div
                        style={{
                            padding: "14px",
                            backgroundColor: "#f4f4f4",
                            borderRadius: "8px",
                            textAlign: "center",
                            marginBottom: "20px"
                        }}
                    >
                        Keine Einträge in deiner Watchlist.
                    </div>
                )}

                {/* Grid Darstellung */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "18px"
                    }}
                >
                    {items.map(item => (
                        <div
                            key={item.id}
                            style={{
                                backgroundColor: "#ffffff",
                                padding: "16px",
                                border: "1px solid #ddd",
                                borderRadius: "10px",
                                boxShadow: "0 2px 6px rgba(0,0,0,0.07)",
                                display: "flex",
                                flexDirection: "column",
                                height: "100%",
                                transition: "0.15s",
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = "translateY(-3px)";
                                e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.12)";
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = "translateY(0)";
                                e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.07)";
                            }}
                        >
                            <div style={{ fontSize: "18px", fontWeight: "600" }}>
                                {item.stock.symbol}
                            </div>

                            <div style={{ fontSize: "14px", color: "#555" }}>
                                {item.stock.name}, {item.stock.exchange}
                            </div>

                            <div style={{ marginTop: "12px" }}>
                                <div
                                    style={{
                                        display: "inline-block",
                                        padding: "4px 10px",
                                        borderRadius: "6px",
                                        backgroundColor: "#eef6ff",
                                        border: "1px solid #d0dfff",
                                        fontWeight: "bold",
                                        fontSize: "15px"
                                    }}
                                >
                                    {item.quote ? item.quote.current + " USD" : "Keine Daten"}
                                </div>

                                <div
                                    style={{
                                        marginTop: "6px",
                                        color: item.quote?.change >= 0 ? "green" : "red"
                                    }}
                                >
                                    {item.quote
                                        ? `${item.quote.change} USD (${item.quote.percentChange}%)`
                                        : ""}
                                </div>
                            </div>

                            <button
                                onClick={() =>
                                    navigate(`/home/${id}/historyData`, {
                                        state: { symbol: item.stock.symbol, name: item.stock.name }
                                    })
                                }
                                style={{
                                    marginTop: "12px",
                                    padding: "8px 12px",
                                    backgroundColor: "#3498db",
                                    borderRadius: "6px",
                                    border: "none",
                                    color: "white",
                                    cursor: "pointer",
                                    fontSize: "14px"
                                }}
                            >
                                Kursverlauf anzeigen
                            </button>


                            <button
                                onClick={() => deleteItem(item.id)}
                                style={{
                                    marginTop: "auto",
                                    padding: "8px 12px",
                                    backgroundColor: "#e74c3c",
                                    borderRadius: "6px",
                                    border: "none",
                                    color: "white",
                                    cursor: "pointer",
                                    fontSize: "14px",
                                    marginTop: "14px"
                                }}
                            >
                                Entfernen
                            </button>
                        </div>
                    ))}
                </div>
            </div>
          </PageFrame>
        </div>
    );
}
