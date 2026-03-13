import { useNavigate } from "react-router-dom";

function EventCard({ title, duration, eventId }) {

  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >

      <div>
        <h3>{title}</h3>
        <p style={{ color: "#6b7280" }}>{duration} minutes</p>
      </div>

      <button
        onClick={() => navigate(`/book/${eventId}`)}
        style={{
          background: "#006bff",
          color: "white",
          border: "none",
          padding: "10px 18px",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Book
      </button>

    </div>
  );
}

export default EventCard;