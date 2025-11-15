// src/service/vendors.js

export const getVendors = async (filters = {}) => {
  const token = localStorage.getItem("token");
  const queryParams = new URLSearchParams(filters).toString();

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/vendors${queryParams ? `?${queryParams}` : ""}`,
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

export const getVendorDetail = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/vendors/${id}`,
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

export const createVendor = async (request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/vendors`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    method: "POST",
    body: JSON.stringify({
      shop_name: request.shop_name,
      shop_description: request.shop_description,
    }),
  });

  const result = await response.json();
  return result;
};

export const updateVendor = async (id, request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/vendors/${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "PUT",
      body: JSON.stringify({
        shop_name: request.shop_name,
        shop_description: request.shop_description,
        status: request.status,
      }),
    }
  );

  const result = await response.json();
  return result;
};

export const deleteVendor = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/vendors/${id}`,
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
