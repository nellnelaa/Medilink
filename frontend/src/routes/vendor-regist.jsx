import { useNavigate, createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import bgImage from "/image/lorong-rs2.jpg";
import { createVendor } from "../service/vendors";
import { toast } from "react-toastify";

export const Route = createFileRoute("/vendor-regist")({
  component: VendorRegistration,
});

function VendorRegistration() {
  const navigate = useNavigate();
  const { token, user } = useSelector((state) => state.auth);

  const [shopName, setShopName] = useState("");
  const [shopDescription, setShopDescription] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect jika belum login
  useEffect(() => {
    if (!token) {
      toast.error("Silakan login terlebih dahulu");
      navigate({ to: "/login" });
    }
  }, [token, navigate]);

  // Redirect jika sudah vendor atau admin
  useEffect(() => {
    if (user) {
      if (user.role_id === 1) {
        // Admin
        toast.info("Admin tidak perlu mendaftar sebagai vendor");
        navigate({ to: "/admin" });
      } else if (user.role_id === 3) {
        // Sudah vendor
        toast.info("Anda sudah terdaftar sebagai vendor");
        navigate({ to: "/vendor" });
      }
    }
  }, [user, navigate]);

  const onSubmit = async (event) => {
    event.preventDefault();

    // Validasi
    if (!shopName.trim()) {
      toast.error("Nama toko harus diisi");
      return;
    }

    if (shopName.trim().length < 3) {
      toast.error("Nama toko minimal 3 karakter");
      return;
    }

    if (!shopDescription.trim()) {
      toast.error("Deskripsi toko harus diisi");
      return;
    }

    if (shopDescription.trim().length < 10) {
      toast.error("Deskripsi toko minimal 10 karakter");
      return;
    }

    setLoading(true);

    const body = {
      shop_name: shopName.trim(),
      shop_description: shopDescription.trim(),
    };

    try {
      const result = await createVendor(body);

      if (result.success) {
        toast.success(
          "Pengajuan vendor berhasil! Silakan tunggu persetujuan admin."
        );
        // Redirect ke halaman profil atau home
        navigate({ to: "/" });
        return;
      }

      toast.error(result?.message || "Gagal mengajukan vendor");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Terjadi kesalahan saat mengirim pengajuan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Daftar Sebagai Vendor
          </h2>
          <p className="text-gray-600">
            Bergabunglah dengan Medilink dan jual produk kesehatan Anda
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-blue-500"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Catatan:</strong> Pengajuan Anda akan direview oleh
                admin. Status akan diupdate melalui email atau notifikasi.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit}>
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Nama Toko <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Contoh: Apotek Sehat Sentosa"
              maxLength={255}
              disabled={loading}
            />
            <p className="text-xs text-gray-500 mt-1">
              Minimal 3 karakter, maksimal 255 karakter
            </p>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">
              Deskripsi Toko <span className="text-red-500">*</span>
            </label>
            <textarea
              value={shopDescription}
              onChange={(e) => setShopDescription(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Jelaskan tentang toko Anda, produk yang dijual, dan keunggulan toko Anda..."
              rows={5}
              maxLength={1000}
              disabled={loading}
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-500">Minimal 10 karakter</p>
              <p className="text-xs text-gray-500">
                {shopDescription.length}/1000
              </p>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-green-800 mb-3">
              Keuntungan Menjadi Vendor:
            </h3>
            <ul className="space-y-2 text-sm text-green-700">
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 mr-2 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Jangkauan pasar yang lebih luas</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 mr-2 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Dashboard untuk mengelola produk dan pesanan</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-5 w-5 mr-2 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Sistem pembayaran yang aman dan terpercaya</span>
              </li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate({ to: "/" })}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-medium"
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium disabled:bg-blue-400 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Memproses...
                </span>
              ) : (
                "Kirim Pengajuan"
              )}
            </button>
          </div>
        </form>

        {/* Footer Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Sudah menjadi vendor?{" "}
            <button
              onClick={() => navigate({ to: "/login" })}
              className="text-blue-600 hover:underline font-medium"
            >
              Login di sini
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
