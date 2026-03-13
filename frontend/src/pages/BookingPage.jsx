import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

function BookingPage() {

  const navigate = useNavigate();
  const { eventId } = useParams();

  const [selectedDate, setSelectedDate] = useState();
  const [selectedTime, setSelectedTime] = useState("");
  const [showSlots, setShowSlots] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30"
  ];

  const handleBooking = async () => {

  if (!selectedDate) return alert("Select a date");
  if (!selectedTime) return alert("Select a time");
  if (!name || !email) return alert("Enter name and email");

  try {

    const formattedDate = selectedDate.toISOString().split("T")[0];

    const startDateTime = new Date(`${formattedDate}T${selectedTime}:00`);
    const endDateTime = new Date(startDateTime.getTime() + 30 * 60000);

    await axios.post("https://calendly-clone-8p5t.onrender.com/api/bookings", {

      eventId:"65f000000000000000000001",       // event id from URL       // event id from URL
      inviteeName: name,
      inviteeEmail: email,

      date: formattedDate,     // REQUIRED by backend

      startTime: startDateTime,
      endTime: endDateTime

    });

    navigate("/confirmation");

  } catch (error) {

    console.log(error);

    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert("Booking failed");
    }

  }
};


  return (

    <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>

      <div
        style={{
          display: "flex",
          width: "900px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
        }}
      >

        {/* LEFT PANEL */}

        <div style={{ width: "40%", padding: "30px", borderRight: "1px solid #eee" }}>

          <h2>30 Minute Meeting</h2>

          <p style={{ color: "#555" }}>
            Duration: 30 minutes
          </p>

          <p style={{ fontSize: "12px", color: "#888" }}>
            Event ID: {eventId}
          </p>

        </div>


        {/* RIGHT PANEL */}

        <div style={{ width: "60%", padding: "30px" }}>

          <h3>Select a Date</h3>

          <DayPicker
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              setSelectedDate(date);
              setShowSlots(true);
            }}
          />

          {showSlots && (
            <>
              <h3 style={{ marginTop: "20px" }}>Available Times</h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: "10px",
                  marginTop: "10px"
                }}
              >

                {timeSlots.map((slot) => (

                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: selectedTime === slot
                        ? "2px solid #006bff"
                        : "1px solid #ddd",
                      background: selectedTime === slot
                        ? "#006bff"
                        : "white",
                      color: selectedTime === slot
                        ? "white"
                        : "black",
                      cursor: "pointer"
                    }}
                  >
                    {slot}

                  </button>

                ))}

              </div>
            </>
          )}

          {selectedTime && (

            <div style={{ marginTop: "25px" }}>

              <h3>Enter Details</h3>

              <input
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginTop: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd"
                }}
              />

              <input
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  marginTop: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ddd"
                }}
              />

              <button
                onClick={handleBooking}
                style={{
                  width: "100%",
                  marginTop: "15px",
                  padding: "12px",
                  background: "#006bff",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Schedule Event
              </button>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default BookingPage;