// PageFrame.jsx
export default function PageFrame({ children }) {
  return (
    <div
      style={{
        padding: "80px 24px 24px 24px",
        background: "linear-gradient(to bottom, #e0f2ff, #c2e0ff)",
        minHeight: "100vh",
        boxSizing: "border-box",
        display: "flex",
        justifyContent: "center"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",          // macht alles insgesamt kleiner
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          border: "2px solid #e0e0e0",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          boxSizing: "border-box",
          minHeight: "calc(100vh - 160px)"
        }}
      >
        {children}
      </div>
    </div>
  );
}
