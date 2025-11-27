export default function PageFrame({ children }) {
  return (
    <div
      style={{
        padding: "30px",
        background: "linear-gradient(to bottom, #e0f2ff, #c2e0ff)",
        minHeight: "100vh",
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          border: "2px solid #e0e0e0",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          minHeight: "calc(100vh - 120px)",
          boxSizing: "border-box"
        }}
      >
        {children}
      </div>
    </div>
  );
}
