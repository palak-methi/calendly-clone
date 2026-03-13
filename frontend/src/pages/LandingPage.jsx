import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "60px",
        gap: "40px"
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ maxWidth: "500px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
          Easy scheduling ahead
        </h1>

        <p style={{ fontSize: "18px", color: "#666", marginBottom: "30px" }}>
          Join professionals who easily book meetings with this simple
          scheduling platform.
        </p>

        <button
          onClick={() => navigate("/events")}
          style={{
            background: "#006bff",
            color: "white",
            border: "none",
            padding: "14px 28px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            marginRight: "10px"
          }}
        >
          Get Started
        </button>

        <button
          style={{
            border: "1px solid #ddd",
            padding: "14px 28px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Log In
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          width: "420px",
          height: "300px",
          background: "#f3f4f6",
          borderRadius: "12px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#999"
        }}
      >
        Booking UI Preview
      </div>
    </div>
  );
}

export default LandingPage;