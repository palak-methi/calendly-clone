import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import EventsPage from "./pages/EventsPage";
import BookingPage from "./pages/BookingPage";
import ConfirmationPage from "./pages/ConfirmationPage";

function Home() {
  return null;
}

function App() {
  return (
    <BrowserRouter>

      <Layout>

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/book/:eventId" element={<BookingPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />

        </Routes>

      </Layout>

    </BrowserRouter>
  );
}

export default App;