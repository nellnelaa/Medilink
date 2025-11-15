// src/service/feedbacks.js

export const getFeedbacks = async (query = {}) => {
  const token = localStorage.getItem("token");
  const params = new URLSearchParams(query).toString();

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/feedbacks?${params}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "GET",
    }
  );

  const result = await response.json();
  return result;
};

export const getFeedbackById = async (id) => {
  const token = localStorage.getItem("token");
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/feedbacks/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "GET",
    }
  );

  const result = await response.json();
  return result;
};

export const createFeedback = async (request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/feedbacks`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    method: "POST",
    body: JSON.stringify({
      name: request.name,
      email: request.email,
      text: request.text,
    }),
  });

  const result = await response.json();
  return result;
};

export const updateFeedback = async (id, request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/feedbacks/${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "PUT",
      body: JSON.stringify({
        name: request.name,
        email: request.email,
        text: request.text,
      }),
    }
  );

  const result = await response.json();
  return result;
};

export const deleteFeedback = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/feedbacks/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      method: "DELETE",
    }
  );

  const result = await response.json();
  return result;
};
