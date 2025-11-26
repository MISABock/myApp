import { useEffect } from "react";

export default function LogoutSuccessPage() {

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = "http://localhost:3000/login";
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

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
          padding: "32px 26px 28px 26px",
          boxShadow: "0 20px 35px rgba(0,0,0,0.45)",
          border: "1px solid rgba(148, 163, 184, 0.25)",
          color: "white",
          textAlign: "center"
        }}
      >
        <h1
          style={{
            fontSize: "24px",
            marginBottom: "6px"
          }}
        >
          Erfolgreich ausgeloggt
        </h1>

        <p
          style={{
            fontSize: "14px",
            color: "#9ca3af",
            marginBottom: "24px"
          }}
        >
          Du wirst gleich automatisch zum Login weitergeleitet.
        </p>

        <a
          href="http://localhost:3000/login"
          style={{
            display: "inline-block",
            padding: "10px 20px",
            borderRadius: "999px",
            textDecoration: "none",
            fontSize: "15px",
            color: "white",
            background: "linear-gradient(to right, #3b82f6, #6366f1)",
            boxShadow: "0 10px 18px rgba(59,130,246,0.35)",
            transition: "transform 0.1s ease, box-shadow 0.1s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow =
              "0 14px 22px rgba(59,130,246,0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 10px 18px rgba(59,130,246,0.35)";
          }}
        >
          Jetzt einloggen
        </a>

        <p
          style={{
            marginTop: "16px",
            fontSize: "13px",
            color: "#6b7280"
          }}
        >
          Weiterleitung in wenigen Sekunden...
        </p>
      </div>
    </div>
  );
}
