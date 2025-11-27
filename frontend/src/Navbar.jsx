import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";

export default function Navbar({ id }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await fetch(`${process.env.REACT_APP_FRONTEND_URL}/logout`, {
        method: "POST",
        credentials: "include"
      });
      navigate("/logout-success");
    } catch (error) {
      console.error("Logout fehlgeschlagen:", error);
    }
  };

  const baseLinkStyle = {
    textDecoration: "none",
    fontSize: "14px",
    padding: "16x 20px",
    borderRadius: "999px",
    transition: "background-color 0.15s ease, color 0.15s ease",
    display: "inline-flex",
    alignItems: "center"
  };

  const getLinkStyle = (path) => {
    const isActive = location.pathname.startsWith(path);
    return {
      ...baseLinkStyle,
      color: isActive ? "#e5e7eb" : "#9ca3af",
      backgroundColor: isActive ? "rgba(37, 99, 235, 0.35)" : "transparent"
    };
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        zIndex: 20,
        width: "100%",
        background:
          "linear-gradient(to right, rgba(15,23,42,0.96), rgba(15,23,42,0.9))",
        borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
        boxShadow: "0 10px 25px rgba(0,0,0,0.55)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        padding: "10px 26px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      }}
    >
      {/* Brand / Name */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px"
        }}
      >
        <img
        src="/myfinance-logo.png"   // <-- Speichere dein Logo hier (public/myfinance-logo.png)
        alt="MyFinance Logo"
        style={{
            width: "130px",          // <-- Logo etwas größer
            height: "auto",
            objectFit: "contain",
            filter: "drop-shadow(0 0 8px rgba(255,255,255,0.2))"
        }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 1.1
          }}
        >
          <span
            style={{
              fontSize: "15px",
              color: "#e5e7eb",
              fontWeight: 600
            }}
          >
            Dashboard
          </span>
          <span
            style={{
              fontSize: "11px",
              color: "#9ca3af"
            }}
          >
            Watchlist und Stockliste im Überblick
          </span>
        </div>
      </div>

    {/* Links */}
    <div
    style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        fontSize: "18px",
        flex: 1
    }}
    >
    <Link
        to={`/home/${id}/stocklist`}
        style={getLinkStyle(`/home/${id}/stocklist`)}
        onMouseEnter={(e) => {
        e.currentTarget.style.color = "#e5e7eb";
        if (!location.pathname.startsWith(`/home/${id}/stocklist`)) {
            e.currentTarget.style.backgroundColor = "rgba(31, 41, 55, 0.8)";
        }
        }}
        onMouseLeave={(e) => {
        const isActive = location.pathname.startsWith(`/home/${id}/stocklist`);
        e.currentTarget.style.color = isActive ? "#e5e7eb" : "#9ca3af";
        e.currentTarget.style.backgroundColor = isActive
            ? "rgba(37, 99, 235, 0.35)"
            : "transparent";
        }}
    >
        Stockliste
    </Link>

    <Link
        to={`/home/${id}/watchlist`}
        style={getLinkStyle(`/home/${id}/watchlist`)}
        onMouseEnter={(e) => {
        e.currentTarget.style.color = "#e5e7eb";
        if (!location.pathname.startsWith(`/home/${id}/watchlist`)) {
            e.currentTarget.style.backgroundColor = "rgba(31, 41, 55, 0.8)";
        }
        }}
        onMouseLeave={(e) => {
        const isActive = location.pathname.startsWith(`/home/${id}/watchlist`);
        e.currentTarget.style.color = isActive ? "#e5e7eb" : "#9ca3af";
        e.currentTarget.style.backgroundColor = isActive
            ? "rgba(37, 99, 235, 0.35)"
            : "transparent";
        }}
    >
        Watchlist
    </Link>

    <Link
        to={`/home/${id}/mydata`}
        style={getLinkStyle(`/home/${id}/mydata`)}
        onMouseEnter={(e) => {
        e.currentTarget.style.color = "#e5e7eb";
        if (!location.pathname.startsWith(`/home/${id}/mydata`)) {
            e.currentTarget.style.backgroundColor = "rgba(31, 41, 55, 0.8)";
        }
        }}
        onMouseLeave={(e) => {
        const isActive = location.pathname.startsWith(`/home/${id}/mydata`);
        e.currentTarget.style.color = isActive ? "#e5e7eb" : "#9ca3af";
        e.currentTarget.style.backgroundColor = isActive
            ? "rgba(37, 99, 235, 0.35)"
            : "transparent";
        }}
    >
        Meine Daten
    </Link>

    <Link
        to={`/home/${id}/settings`}
        style={getLinkStyle(`/home/${id}/settings`)}
        onMouseEnter={(e) => {
        e.currentTarget.style.color = "#e5e7eb";
        if (!location.pathname.startsWith(`/home/${id}/settings`)) {
            e.currentTarget.style.backgroundColor = "rgba(31, 41, 55, 0.8)";
        }
        }}
        onMouseLeave={(e) => {
        const isActive = location.pathname.startsWith(`/home/${id}/settings`);
        e.currentTarget.style.color = isActive ? "#e5e7eb" : "#9ca3af";
        e.currentTarget.style.backgroundColor = isActive
            ? "rgba(37, 99, 235, 0.35)"
            : "transparent";
        }}
    >
        Einstellungen
    </Link>
    </div>



      {/* Logout Button */}
      <button
        onClick={handleLogout}
        style={{
          background:
            "linear-gradient(to right, #ef4444, #f97316)",
          color: "white",
          border: "none",
          padding: "8px 18px",
          borderRadius: "999px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 500,
          boxShadow: "0 10px 18px rgba(239,68,68,0.35)",
          transition: "transform 0.1s ease, box-shadow 0.1s ease, opacity 0.1s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-1px)";
          e.currentTarget.style.boxShadow =
            "0 14px 22px rgba(239,68,68,0.45)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 10px 18px rgba(239,68,68,0.35)";
        }}
      >
        Logout
      </button>
      <Link
        to={`/home/${id}/personalinfo`}
        style={{
          marginLeft: "14px",
          fontSize: "26px",
          color: "#ffffff",
          cursor: "pointer",
          textDecoration: "none",
          padding: "6px 10px",
          borderRadius: "50%",
          transition: "background-color 0.15s ease, color 0.15s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        <FaRegUserCircle />
      </Link>

    </nav>
  );
}
