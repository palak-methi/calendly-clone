function ConfirmationPage() {
  return (

    <div
      style={{
        maxWidth: "700px",
        margin: "80px auto",
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
        textAlign: "center"
      }}
    >

      <h1 style={{ color: "#16a34a", marginBottom: "20px" }}>
        ✅ Meeting Scheduled
      </h1>

      <p style={{ fontSize: "18px", color: "#555" }}>
        Your meeting has been booked successfully.
      </p>

      <p style={{ marginTop: "15px", color: "#777" }}>
        A confirmation email will be sent shortly.
      </p>

    </div>

  );
}

export default ConfirmationPage;