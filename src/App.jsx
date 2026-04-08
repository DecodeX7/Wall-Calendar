import Calendar from "./components/Calendar";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e8e0d0 0%, #f5efe4 40%, #ede4d8 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "980px",
          background: "rgba(250,248,243,0.92)",
          backdropFilter: "blur(20px)",
          borderRadius: "28px",
          overflow: "hidden",
          boxShadow:
            "0 2px 0 #c0b8a8, 0 4px 0 #b0a898, 0 8px 0 rgba(0,0,0,0.04), 0 12px 40px rgba(0,0,0,0.16), 0 40px 80px rgba(0,0,0,0.10)",
        }}
      >
        {/* Spiral binding bar */}
        <div
          style={{
            height: 26,
            background: "linear-gradient(to bottom, #c8c0b0, #b8b0a0)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 38,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: "radial-gradient(circle at 38% 35%, #888, #555 55%, #333)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>

        <Calendar />
      </div>
    </div>
  );
}

export default App;