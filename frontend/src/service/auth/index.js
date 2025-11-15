export const login = async (request) => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    body: JSON.stringify(request),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const result = await response.json();
  return result;
};

export const register = async (request) => {
  const formData = new FormData();
  formData.append("username", request.username);
  formData.append("email", request.email);
  formData.append("password", request.password);
  formData.append("dob", request.dob);
  formData.append("gender", request.gender);
  formData.append("address", request.address);
  formData.append("city", request.city);
  formData.append("contact_no", request.contact_no);
  formData.append("paypal_id", request.paypal_id);
  if (request.profile_picture) {
    formData.append("profile_picture", request.profile_picture);
  }

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/register`,
    {
      method: "POST",
      body: formData,
    }
  );

  const result = await response.json();
  return result;
};

export const profile = async () => {
  const token = localStorage.getItem("token");
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/profile`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
    method: "GET",
  });

  const result = await response.json();
  return result;
};
