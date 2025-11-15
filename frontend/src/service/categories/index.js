// src/service/categories.js

export const getCategories = async (filters = {}) => {
  const token = localStorage.getItem("token");
  const queryParams = new URLSearchParams(filters).toString();

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/categories${queryParams ? `?${queryParams}` : ""}`,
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

export const getCategoryDetail = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/categories/${id}`,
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

export const createCategory = async (request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/categories`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    method: "POST",
    body: JSON.stringify({
      name: request.name,
      description: request.description,
    }),
  });

  const result = await response.json();
  return result;
};

export const updateCategory = async (id, request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/categories/${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "PUT",
      body: JSON.stringify({
        name: request.name,
        description: request.description,
      }),
    }
  );

  const result = await response.json();
  return result;
};

export const deleteCategory = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/categories/${id}`,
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
