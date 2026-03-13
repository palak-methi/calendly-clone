import EventCard from "../components/EventCard";

function EventsPage() {

  const events = [
    { _id: "1", title: "30 Minute Meeting", duration: 30 }
  ];

  return (
    <div style={{ marginTop: "60px" }}>

      <h2 style={{ marginBottom: "20px" }}>Select an Event</h2>

      {events.map((event) => (
        <EventCard
          key={event._id}
          eventId={event._id}
          title={event.title}
          duration={event.duration}
        />
      ))}

    </div>
  );
}

export default EventsPage;