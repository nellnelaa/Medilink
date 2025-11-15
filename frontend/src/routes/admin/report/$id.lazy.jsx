import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import { ArrowLeft, Save, X, FolderOpen } from "lucide-react";
import { toast } from "react-toastify";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getCategoryDetail,
  updateCategory,
} from "../../../../service/categories";
import ConfirmationDialog from "../../../../components/CancelConfirmation";

export const Route = createLazyFileRoute("/admin/report/$id")({
  component: EditCategory,
});

function EditCategory() {
  const navigate = useNavigate();
  const { id } = Route.useParams();

  const {
    data: categoryData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["category", id],
    queryFn: () => getCategoryDetail(id),
    enabled: !!id,
  });

  const { mutate: update, isPending } = useMutation({
    mutationFn: (request) => updateCategory(id, request),
    onSuccess: () => {
      toast.success("Kategori berhasil diperbarui!");
      navigate({ to: "/admin/categories" });
    },
    onError: (error) => {
      toast.error(
        error?.message || "Terjadi kesalahan saat memperbarui kategori"
      );
    },
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (categoryData?.data) {
      setFormData({
        name: categoryData.data.name || "",
        description: categoryData.data.description || "",
      });
    }
  }, [categoryData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama kategori harus diisi";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Nama kategori minimal 3 karakter";
    } else if (formData.name.trim().length > 100) {
      newErrors.name = "Nama kategori maksimal 100 karakter";
    }

    if (
      formData.description.trim() &&
      formData.description.trim().length < 10
    ) {
      newErrors.description = "Deskripsi minimal 10 karakter jika diisi";
    } else if (formData.description.trim().length > 500) {
      newErrors.description = "Deskripsi maksimal 500 karakter";
    }

    return newErrors;
  };

  const handleSubmit = async () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    update({
      name: formData.name.trim(),
      description: formData.description.trim() || null,
    });
  };

  const handleCancel = () => {
    ConfirmationDialog.showWithNavigation({
      title: "Konfirmasi Batal",
      message:
        "Apakah Anda yakin ingin membatalkan? Perubahan yang sudah dibuat akan hilang.",
      navigateTo: "/admin/categories",
      navigate,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data kategori...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Gagal Memuat Data
          </h2>
          <p className="text-red-600 mb-4">
            {error?.message || "Gagal memuat data kategori"}
          </p>
          <div className="space-x-3">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Coba Lagi
            </button>
            <button
              onClick={() => navigate({ to: "/admin/categories" })}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
            >
              Kembali
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!categoryData?.data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Kategori Tidak Ditemukan
          </h2>
          <p className="text-gray-600 mb-4">
            Kategori dengan ID tersebut tidak ditemukan dalam sistem
          </p>
          <button
            onClick={() => navigate({ to: "/admin/categories" })}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Kembali ke Daftar Kategori
          </button>
        </div>
      </div>
    );
  }

  const isDataChanged =
    formData.name.trim() !== categoryData.data.name ||
    formData.description.trim() !== (categoryData.data.description || "");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={() => navigate({ to: "/admin/categories" })}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali
            </button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Edit Kategori
          </h1>
          <p className="text-gray-600">
            Perbarui informasi kategori pada form berikut
          </p>
        </div>

        {/* Form */}
        <div className="space-y-8">
          {/* Data Kategori */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <FolderOpen className="h-5 w-5 mr-2 text-blue-600" />
              Informasi Kategori
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {/* Nama Kategori */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nama Kategori <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Masukkan nama kategori"
                  maxLength={100}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  {formData.name.length}/100 karakter
                </p>
              </div>

              {/* Deskripsi */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Deskripsi Kategori
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={5}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors ${
                    errors.description ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Jelaskan kategori ini..."
                  maxLength={500}
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.description}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  {formData.description.length}/500 karakter (opsional)
                </p>
              </div>

              {/* Preview Comparison */}
              {isDataChanged && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preview Perubahan
                  </label>
                  <div className="space-y-3">
                    {/* Before */}
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-xs text-gray-500 mb-2">Sebelum:</p>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 bg-gray-200 rounded-lg flex items-center justify-center">
                          <FolderOpen className="h-5 w-5 text-gray-600" />
                        </div>
                        <div className="ml-3 flex-1">
                          <h3 className="text-base font-semibold text-gray-900">
                            {categoryData.data.name}
                          </h3>
                          {categoryData.data.description && (
                            <p className="text-sm text-gray-600 mt-1">
                              {categoryData.data.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* After */}
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                      <p className="text-xs text-blue-700 mb-2">Sesudah:</p>
                      <div className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FolderOpen className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="ml-3 flex-1">
                          <h3 className="text-base font-semibold text-gray-900">
                            {formData.name.trim()}
                          </h3>
                          {formData.description.trim() && (
                            <p className="text-sm text-gray-600 mt-1">
                              {formData.description.trim()}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Category Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Informasi Kategori
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">ID Kategori</p>
                <p className="font-medium text-gray-900">
                  #{categoryData.data.id}
                </p>
              </div>
              {/* Add more info if available in your API */}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:justify-end">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <X className="h-4 w-4 mr-2" />
              Batal
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isPending || !formData.name.trim() || !isDataChanged}
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Memperbarui...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Perbarui Kategori
                </> 
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}