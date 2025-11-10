import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

async function callApi(method, endpoint, data) {
  const url = `${API_URL}${endpoint}`;
  const response = await axios({ method, url, data });
  return response.data;
}

export const getProfiles = async () => callApi("get", "/profiles");

export const createProfile = async (name) =>
  callApi("post", "/profiles", { name });

export const getProfile = async (id) => callApi("get", `/profiles/${id}`);

export const getEvents = async () => callApi("get", "/events");

export const createEvent = async (eventData) =>
  callApi("post", "/events", eventData);

export const updateEvent = async (id, eventData) =>
  callApi("put", `/events/${id}`, eventData);
