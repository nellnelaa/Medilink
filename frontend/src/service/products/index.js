// src/service/products.js

export const getProducts = async (filters = {}) => {
  const token = localStorage.getItem("token");
  const queryParams = new URLSearchParams(filters).toString();

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/products${queryParams ? `?${queryParams}` : ""}`,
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

export const getProductDetail = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/products/${id}`,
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

export const createProduct = async (request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    method: "POST",
    body: JSON.stringify({
      name: request.name,
      description: request.description,
      price: request.price,
      stock: request.stock,
      category_id: request.category_id,
      vendor_id: request.vendor_id,
      image_url: request.image_url,
      is_active: request.is_active,
    }),
  });

  const result = await response.json();
  return result;
};

export const updateProduct = async (id, request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/products/${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      method: "PUT",
      body: JSON.stringify({
        name: request.name,
        description: request.description,
        price: request.price,
        stock: request.stock,
        category_id: request.category_id,
        vendor_id: request.vendor_id,
        image_url: request.image_url,
        is_active: request.is_active,
      }),
    }
  );

  const result = await response.json();
  return result;
};

export const deleteProduct = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/products/${id}`,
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
