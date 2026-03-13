import axios from "axios";

const API = axios.create({
  baseURL: "https://calendly-clone-8p5t.onrender.com/api"
});

export const getEvents = () => API.get("/events");