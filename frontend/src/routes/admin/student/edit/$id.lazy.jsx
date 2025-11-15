import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import { ArrowLeft, Save, X } from "lucide-react";
import { toast } from "react-toastify";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getOrderDetail, updateOrderStatus } from "../../../../service/order";
import ConfirmationDialog from "../../../../components/CancelConfirmation";

export const Route = createLazyFileRoute("/admin/student/edit/$id")({
  component: EditOrder,
});

function EditOrder() {
  const navigate = useNavigate();
  const { id } = Route.useParams();

  const {
    data: order,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["order", id],
    queryFn: () => getOrderDetail(id),
    enabled: !!id,
  });

  const { mutate: update, isPending } = useMutation({
    mutationFn: (request) => updateOrderStatus(id, request),
    onSuccess: () => {
      toast.success("Data order berhasil diperbarui!");
      navigate({ to: "/admin/student" });
    },
    onError: (error) => {
      toast.error(error?.message || "Terjadi kesalahan saat memperbarui order");
    },
  });

  const [formData, setFormData] = useState({
    status: "Pending",
    payment_method: "",
    shipping_address: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (order) {
      setFormData({
        status: order.status || "Pending",
        payment_method: order.payment_method || "",
        shipping_address: order.shipping_address || "",
      });
    }
  }, [order]);

  const statusOptions = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.status) newErrors.status = "Status harus dipilih";
    if (!formData.payment_method)
      newErrors.payment_method = "Metode pembayaran harus diisi";
    if (!formData.shipping_address.trim())
      newErrors.shipping_address = "Alamat harus diisi";
    return newErrors;
  };

  const handleSubmit = () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    update(formData);
  };

  const handleCancel = () => {
    ConfirmationDialog.showWithNavigation({
      title: "Konfirmasi Batal",
      message:
        "Apakah Anda yakin ingin membatalkan? Data yang sudah diisi akan hilang.",
      navigateTo: "/admin/student",
      navigate,
    });
  };

  const isFormValid =
    formData.status &&
    formData.payment_method &&
    formData.shipping_address.trim();
  const hasChanges =
    order &&
    (formData.status !== order.status ||
      formData.payment_method !== order.payment_method ||
      formData.shipping_address !== order.shipping_address);

  if (isLoading) return <LoadingScreen message="Memuat data order..." />;
  if (error)
    return (
      <ErrorScreen navigate={navigate} message="Gagal memuat data order" />
    );
  if (!order)
    return (
      <NotFoundScreen navigate={navigate} message="Order tidak ditemukan" />
    );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={() => navigate({ to: "/admin/orders" })}
              className="flex items-center text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali
            </button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Order</h1>
          <p className="text-gray-600">
            Perbarui informasi order pada form berikut
          </p>
        </div>

        {/* Form */}
        <div className="space-y-8">
          {/* Order Details */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Detail Order
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Order
                </label>
                <input
                  type="text"
                  value={order.order_number}
                  disabled
                  className="w-full px-3 py-2 border rounded-lg border-gray-300 bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Amount
                </label>
                <input
                  type="text"
                  value={order.total_amount}
                  disabled
                  className="w-full px-3 py-2 border rounded-lg border-gray-300 bg-gray-100"
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.status ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Pilih Status</option>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {errors.status && (
                  <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="payment_method"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Metode Pembayaran
                </label>
                <input
                  type="text"
                  id="payment_method"
                  name="payment_method"
                  value={formData.payment_method}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.payment_method ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.payment_method && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.payment_method}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="shipping_address"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Alamat Pengiriman
                </label>
                <textarea
                  id="shipping_address"
                  name="shipping_address"
                  value={formData.shipping_address}
                  onChange={handleInputChange}
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.shipping_address
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                {errors.shipping_address && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.shipping_address}
                  </p>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Item Order
              </h3>
              <div className="space-y-3">
                {order.orders_item.map((item) => (
                  <div
                    key={item.id}
                    className="border p-3 rounded-lg bg-gray-50 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{item.products.name}</p>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity} | Harga: {item.price}
                      </p>
                    </div>
                    <img
                      src={item.products.image_url}
                      alt={item.products.name}
                      className="h-12 w-12 object-cover rounded"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50"
            >
              <X className="h-4 w-4 mr-2" />
              Batal
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isPending || !isFormValid || !hasChanges}
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Memperbarui...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Perbarui Order
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable components for loading/error/not found
function LoadingScreen({ message }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">{message}</p>
      </div>
    </div>
  );
}

function ErrorScreen({ navigate, message }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <X className="h-8 w-8 text-red-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Gagal Memuat Data
        </h2>
        <p className="text-red-600 mb-4">{message}</p>
        <div className="space-x-3">
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Coba Lagi
          </button>
          <button
            onClick={() => navigate({ to: "/admin/orders" })}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}

function NotFoundScreen({ navigate, message }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">{message}</h2>
        <button
          onClick={() => navigate({ to: "/admin/orders" })}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Kembali ke Daftar Order
        </button>
      </div>
    </div>
  );
}
