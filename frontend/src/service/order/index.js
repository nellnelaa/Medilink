// orders_service.js

/**
 * Membuat pesanan baru berdasarkan item di keranjang belanja.
 * (POST /api/orders)
 * * @param {object} request - Detail pesanan ({ shipping_address, payment_method }).
 * @returns {Promise<object>} Data pesanan yang baru dibuat.
 */
export const createOrder = async (payload) => {
  const token = localStorage.getItem("token");
  if (!token) return { success: false, message: "User tidak login" };

  const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  return {
    success: data.success ?? response.ok, // true kalau backend berhasil
    message: data.message ?? "",
    data: data.data ?? null,
  };
};


/**
 * Mengambil riwayat pesanan (Order History) untuk pengguna yang sedang login.
 * (GET /api/orders)
 * * @returns {Promise<Array<object>>} Daftar pesanan pengguna.
 */
// Service
export const getOrderHistory = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Token tidak ditemukan. Silakan login kembali.");
  }

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      method: "GET",
    });

    // Periksa status response
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData?.message || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    console.log("Full API Response:", result); // Debug lengkap

    // Validasi response structure
    if (!result) {
      throw new Error("Response kosong dari server");
    }

    if (!result.success) {
      throw new Error(result.message || "Gagal memuat riwayat pesanan.");
    }

    // Pastikan data adalah array
    if (!Array.isArray(result.data)) {
      console.warn("Data bukan array:", result.data);
      return [];
    }

    return result.data;
    
  } catch (error) {
    console.error("Error in getOrderHistory:", error);
    throw error;
  }
};

/**
 * Mengambil detail spesifik dari sebuah pesanan berdasarkan ID.
 * (GET /api/orders/:id)
 * * @param {string | number} id - ID unik pesanan.
 * @returns {Promise<object>} Detail pesanan termasuk item-itemnya.
 */
export const getOrderDetail = async (id) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${import.meta.env.VITE_API_URL}/orders/${id}`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
    method: "GET",
  });

  const result = await response.json();
  if (!result?.success) {
    throw new Error(result?.message || "Gagal mengambil detail pesanan.");
  }

  return result?.data;
};

/**
 * Memperbarui status pesanan. Hanya dapat diakses oleh Admin atau Vendor.
 * (PATCH /api/orders/:id/status)
 * * @param {string | number} id - ID unik pesanan.
 * @param {object} request - Status baru ({ status: "Processing" | "Shipped" | ... }).
 * @returns {Promise<object>} Data pesanan yang telah diperbarui.
 */
export const updateOrderStatus = async (id, request) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/orders/${id}/status`,
    {
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${token}`,
      },
      method: "PATCH",
      body: JSON.stringify(request),
    }
  );

  const result = await response.json();
  if (!result?.success) {
    throw new Error(result?.message || "Gagal memperbarui status pesanan.");
  }

  return result?.data;
};

export const getOrdersByUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) return [];

  const response = await fetch(`${import.meta.env.VITE_API_URL}/orders/user`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  // Pastikan struktur data sesuai
  if (!data || !data.data || !Array.isArray(data.data.data)) return [];

  return data.data.data; // ini pasti array
};


export const cancelOrder = async (id) => {
  const token = localStorage.getItem("token");
  if (!token) return { success: false, message: "User tidak login" };

  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/orders/${id}/cancel`, // <-- endpoint baru
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();
  return {
    success: data.success ?? response.ok,
    message: data.message ?? "",
    data: data.data ?? null,
  };
};
