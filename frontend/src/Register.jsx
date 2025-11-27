import { useState } from "react";

export default function RegisterPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    setLoading(true);

    const user = {
      username: username,
      password: password
    };

    try {
      const res = await fetch(`${process.env.REACT_APP_FRONTEND_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      });

      const text = await res.text();
      setMessage(text);

      if (!res.ok) {
        setIsError(true);
        setLoading(false);
        return;
      }

      setIsError(false);

      setTimeout(() => {
        window.location.href = "http://localhost:3000/login";
      }, 2000);

    } catch (err) {
      setIsError(true);
      setMessage("Fehler bei der Registrierung");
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
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      }}
    >
      <div
        style={{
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
          Konto erstellen
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "#9ca3af",
            textAlign: "center",
            marginBottom: "20px"
          }}
        >
          Lege einen neuen Benutzer an, um dich anzumelden.
        </p>

        {message && (
          <div
            style={{
              marginBottom: "14px",
              padding: "10px 12px",
              borderRadius: "8px",
              fontSize: "13px",
              border: isError
                ? "1px solid rgba(248, 113, 113, 0.6)"
                : "1px solid rgba(52, 211, 153, 0.6)",
              backgroundColor: isError
                ? "rgba(127, 29, 29, 0.7)"
                : "rgba(6, 78, 59, 0.7)",
              color: isError ? "#fecaca" : "#bbf7d0"
            }}
          >
            {message}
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
              placeholder="Wähle einen Benutzernamen"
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
                e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.5)";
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
              placeholder="Wähle ein Passwort"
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
                e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.5)";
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
                : "0 10px 18px rgba(59,130,246,0.35)",
              transition: "transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease",
              opacity: loading ? 0.8 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 14px 22px rgba(59,130,246,0.45)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = loading
                ? "none"
                : "0 10px 18px rgba(59,130,246,0.35)";
            }}
          >
            {loading ? "Wird erstellt..." : "Registrieren"}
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
          Du hast schon ein Konto  
          <a
            href="/login"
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
            Zum Login
          </a>
        </div>
      </div>
    </div>
  );
}
