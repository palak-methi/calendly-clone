import { useNavigate } from "react-router-dom";

function Layout({ children }) {

  const navigate = useNavigate();

  return (
    <div style={{ background: "#f6f9fc", minHeight: "100vh" }}>

      {/* NAVBAR */}

      <header
        style={{
          background: "white",
          padding: "18px 60px",
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >

        <div style={{ display: "flex", alignItems: "center", gap: "35px" }}>

          {/* LOGO */}

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "#006bff",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "600"
              }}
            >
              C
            </div>

            <span style={{ fontSize: "20px", fontWeight: "600", color: "#006bff" }}>
              Calendly
            </span>
          </div>

          {/* MENU */}

          <nav style={{ display: "flex", gap: "25px", color: "#374151" }}>
            <span>Product ▼</span>
            <span>Solutions ▼</span>
            <span>Resources ▼</span>
            <span>Pricing</span>
          </nav>

        </div>

        {/* RIGHT SIDE */}

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>

          <span>Log In</span>

          <button
            onClick={() => navigate("/events")}
            style={{
              background: "#006bff",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Get started
          </button>

        </div>

      </header>


      {/* HERO SECTION */}

      <div
        style={{
          maxWidth: "1100px",
          margin: "70px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >

        {/* LEFT TEXT */}

        <div style={{ maxWidth: "500px" }}>

          <h1 style={{ fontSize: "48px", marginBottom: "15px" }}>
            Easy scheduling ahead
          </h1>

          <p style={{ fontSize: "18px", color: "#555", marginBottom: "25px" }}>
            Join professionals who easily book meetings with this
            simple scheduling platform.
          </p>

          <div style={{ display: "flex", gap: "15px" }}>

            <button
              onClick={() => navigate("/events")}
              style={{
                background: "#006bff",
                color: "white",
                border: "none",
                padding: "12px 24px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Get Started
            </button>

            <button
              style={{
                background: "#e5e7eb",
                border: "none",
                padding: "12px 24px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Log In
            </button>

          </div>

        </div>


        {/* RIGHT CARD */}

        <div
          style={{
            width: "420px",
            background: "white",
            borderRadius: "14px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
            padding: "25px"
          }}
        >

          <h3 style={{ marginBottom: "20px" }}>
            Reduce no-shows and stay on track
          </h3>

          <div style={{ display: "flex", gap: "15px" }}>

            {/* CARD 1 */}

            <div
              style={{
                flex: 1,
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center"
              }}
            >

              <div style={{ fontSize: "12px", color: "#2563eb" }}>
                Workflow
              </div>

              <h4>Send text reminder</h4>

              <div
                style={{
                  border: "1px solid #2563eb",
                  borderRadius: "6px",
                  padding: "6px",
                  fontSize: "12px",
                  margin: "10px 0"
                }}
              >
                24 hours before event starts
              </div>

              <div
                style={{
                  background: "#f3f4f6",
                  borderRadius: "6px",
                  padding: "6px",
                  fontSize: "12px"
                }}
              >
                Send text to invitees
              </div>

            </div>


            {/* CARD 2 */}

            <div
              style={{
                flex: 1,
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center"
              }}
            >

              <div style={{ fontSize: "12px", color: "#2563eb" }}>
                Workflow
              </div>

              <h4>Send follow-up email</h4>

              <div
                style={{
                  border: "1px solid #2563eb",
                  borderRadius: "6px",
                  padding: "6px",
                  fontSize: "12px",
                  margin: "10px 0"
                }}
              >
                2 hours after event ends
              </div>

              <div
                style={{
                  background: "#f3f4f6",
                  borderRadius: "6px",
                  padding: "6px",
                  fontSize: "12px"
                }}
              >
                Send email to invitees
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* PAGE CONTENT */}

      <div style={{ maxWidth: "1100px", margin: "0 auto 80px" }}>
        {children}
      </div>

    </div>
  );
}

export default Layout;