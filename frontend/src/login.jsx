import { useState } from "react";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);

    try {
      const res = await fetch(`${process.env.REACT_APP_FRONTEND_URL}/login`, {
        method: "POST",
        body: formData,
        credentials: "include"
      });

      if (!res.ok) {
        setError("Login fehlgeschlagen. Bitte Benutzername und Passwort prüfen.");
        setLoading(false);
        return;
      }

      const data = await res.json();

      window.location.href = "http://localhost:3000/home/" + data.id;
    } catch (err) {
      setError("Server nicht erreichbar. Versuche es später erneut.");
      setLoading(false);
    }
  };

return (
  <div
    style={{
      minHeight: "100vh",
      margin: 0,
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(circle at top, #1f2937 0, #020617 55%)",
      fontFamily:
        "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "1100px",
        display: "flex",
        gap: "48px",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px"
      }}
    >
      {/* linke Seite: Text / Branding */}
      <div
        style={{
          flex: 1,
          color: "white",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          maxWidth: "460px"
        }}
      >
        <span
          style={{
            fontSize: "20px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "#9ca3af"
          }}
        >
          MyFinance
        </span>

        <h1
          style={{
            fontSize: "30px",
            lineHeight: 1.2,
            margin: 0
          }}
        >
          Deine persönliche Übersicht für Finanzen und Aktien.
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#9ca3af",
            margin: 0
          }}
        >
          Melde dich an und greife auf deine Aktien Watchlist, Suche neue Titel und 
          informiere dich über den markt, alles an einem Ort.
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            marginTop: "10px",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "13px",
            color: "#e5e7eb"
          }}
        >
          <li>• Behalte deine wichtigsten Titel im Blick</li>
          <li>• Synchronisiert mit deinem Benutzerkonto</li>
          <li>• Einsicht gewinnen über die Märkte</li>
        </ul>
      </div>

      {/* rechte Seite: deine bestehende Login Card */}
      <div
        style={{
          flexShrink: 0,
          width: "100%",
          maxWidth: "380px",
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          borderRadius: "16px",
          padding: "28px 26px 24px 26px",
          boxShadow: "0 20px 35px rgba(0,0,0,0.45)",
          border: "1px solid rgba(148, 163, 184, 0.25)",
          color: "white"
        }}
      >
        <h1
          style={{
            fontSize: "24px",
            marginBottom: "6px",
            textAlign: "center"
          }}
        >
          Willkommen zurück
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "#9ca3af",
            textAlign: "center",
            marginBottom: "20px"
          }}
        >
          Melde dich mit deinem Konto an, um fortzufahren.
        </p>

        {error && (
          <div
            style={{
              marginBottom: "14px",
              padding: "10px 12px",
              backgroundColor: "rgba(127, 29, 29, 0.7)",
              borderRadius: "8px",
              fontSize: "13px",
              color: "#fecaca",
              border: "1px solid rgba(248, 113, 113, 0.6)"
            }}
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <label
              htmlFor="username"
              style={{
                fontSize: "13px",
                color: "#d1d5db"
              }}
            >
              Benutzername
            </label>
            <input
              id="username"
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                padding: "9px 11px",
                borderRadius: "8px",
                border: "1px solid rgba(148, 163, 184, 0.5)",
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                color: "white",
                fontSize: "14px",
                outline: "none"
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#60a5fa";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(148, 163, 184, 0.5)";
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <label
              htmlFor="password"
              style={{
                fontSize: "13px",
                color: "#d1d5db"
              }}
            >
              Passwort
            </label>
            <input
              id="password"
              type="password"
              placeholder="Dein Passwort"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                padding: "9px 11px",
                borderRadius: "8px",
                border: "1px solid rgba(148, 163, 184, 0.5)",
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                color: "white",
                fontSize: "14px",
                outline: "none"
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#60a5fa";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(148, 163, 184, 0.5)";
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "10px",
              padding: "9px 12px",
              borderRadius: "999px",
              border: "none",
              fontSize: "15px",
              fontWeight: 500,
              cursor: loading ? "default" : "pointer",
              background: loading
                ? "linear-gradient(to right, #4b5563, #6b7280)"
                : "linear-gradient(to right, #3b82f6, #6366f1)",
              color: "white",
              boxShadow: loading
                ? "none"
                : "0 10px 18px rgba(59, 130, 246, 0.35)",
              transition:
                "transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease",
              opacity: loading ? 0.8 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 14px 22px rgba(59, 130, 246, 0.45)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = loading
                ? "none"
                : "0 10px 18px rgba(59, 130, 246, 0.35)";
            }}
          >
            {loading ? "Wird angemeldet..." : "Anmelden"}
          </button>
        </form>

        <div
          style={{
            marginTop: "18px",
            fontSize: "13px",
            color: "#9ca3af",
            textAlign: "center"
          }}
        >
          Noch kein Konto
          <a
            href="/register"
            style={{
              marginLeft: "4px",
              color: "#60a5fa",
              textDecoration: "none"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = "underline";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = "none";
            }}
          >
            Jetzt registrieren
          </a>
        </div>
      </div>
    </div>
  </div>
);

}
