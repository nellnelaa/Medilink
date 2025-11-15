import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";
import { ArrowLeft, Save, X, FolderOpen } from "lucide-react";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { createCategory } from "../../../service/categories";
import ConfirmationDialog from "../../../components/CancelConfirmation";

export const Route = createLazyFileRoute("/admin/report/create")({
  component: CreateCategory,
});

function CreateCategory() {
  const navigate = useNavigate();

  const { mutate: create, isPending } = useMutation({
    mutationFn: (request) => createCategory(request),
    onSuccess: () => {
      toast.success("Kategori berhasil ditambahkan!");
      navigate({ to: "/admin/categories" });
    },
    onError: (error) => {
      toast.error(
        error?.message || "Terjadi kesalahan saat menambahkan kategori"
      );
    },
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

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

    create({
      name: formData.name.trim(),
      description: formData.description.trim() || null,
    });
  };

  const handleCancel = () => {
    ConfirmationDialog.showWithNavigation({
      title: "Konfirmasi Batal",
      message:
        "Apakah Anda yakin ingin membatalkan? Data yang sudah diisi akan hilang.",
      navigateTo: "/admin/categories",
      navigate,
    });
  };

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
            Tambah Kategori Baru
          </h1>
          <p className="text-gray-600">
            Buat kategori baru untuk mengorganisir produk kesehatan
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <FolderOpen className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Tips:</strong> Gunakan nama kategori yang jelas dan
                mudah dipahami. Contoh: "Obat-obatan", "Vitamin & Suplemen",
                "Alat Kesehatan", dll.
              </p>
            </div>
          </div>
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
                  placeholder="Contoh: Obat-obatan, Vitamin & Suplemen, Alat Kesehatan"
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
                  placeholder="Jelaskan kategori ini, produk apa saja yang termasuk di dalamnya, dan kegunaan kategori ini..."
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

              {/* Preview */}
              {formData.name.trim() && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preview Kategori
                  </label>
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FolderOpen className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4 flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">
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
              )}
            </div>
          </div>

          {/* Example Categories */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Contoh Kategori Populer
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  name: "Obat-obatan",
                  desc: "Berbagai jenis obat resep dan obat bebas",
                },
                {
                  name: "Vitamin & Suplemen",
                  desc: "Vitamin, mineral, dan suplemen kesehatan",
                },
                {
                  name: "Alat Kesehatan",
                  desc: "Alat medis dan kesehatan untuk rumah",
                },
                {
                  name: "Perawatan Pribadi",
                  desc: "Produk kebersihan dan perawatan tubuh",
                },
              ].map((example, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors cursor-pointer"
                  onClick={() =>
                    setFormData({
                      name: example.name,
                      description: example.desc,
                    })
                  }
                >
                  <p className="text-sm font-medium text-gray-900">
                    {example.name}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">{example.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Klik salah satu contoh untuk mengisi form otomatis
            </p>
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
              disabled={isPending || !formData.name.trim()}
              className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Kategori
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
