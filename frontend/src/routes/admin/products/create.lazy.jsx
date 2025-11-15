import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Save,
  X,
  Package,
  DollarSign,
  Hash,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-toastify";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createProduct } from "../../../service/products";
import { getCategories } from "../../../service/categories";
import { getVendors } from "../../../service/vendors";
import ConfirmationDialog from "../../../components/CancelConfirmation";

export const Route = createLazyFileRoute("/admin/products/create")({
  component: CreateProduct,
});

function CreateProduct() {
  const navigate = useNavigate();

  const { mutate: create, isPending } = useMutation({
    mutationFn: (request) => createProduct(request),
    onSuccess: () => {
      toast.success("Produk berhasil ditambahkan!");
      navigate({ to: "/admin/products" });
    },
    onError: (error) => {
      toast.error(
        error?.message || "Terjadi kesalahan saat menambahkan produk"
      );
    },
  });

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  const { data: vendorsData } = useQuery({
    queryKey: ["vendors"],
    queryFn: () => getVendors(),
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category_id: "",
    vendor_id: "",
    image_url: "",
    is_active: true,
  });

  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    if (categoriesData?.data) {
      setCategories(categoriesData.data);
    }
  }, [categoriesData]);

  useEffect(() => {
    if (vendorsData?.data) {
      // Filter only approved vendors
      const approvedVendors = vendorsData.data.filter(
        (v) => v.status === "approved"
      );
      setVendors(approvedVendors);
    }
  }, [vendorsData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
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
      newErrors.name = "Nama produk harus diisi";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Nama produk minimal 3 karakter";
    } else if (formData.name.trim().length > 255) {
      newErrors.name = "Nama produk maksimal 255 karakter";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Deskripsi produk harus diisi";
    } else if (formData.description.trim().length < 10) {
      newErrors.description = "Deskripsi minimal 10 karakter";
    }

    if (!formData.price) {
      newErrors.price = "Harga harus diisi";
    } else if (isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = "Harga harus berupa angka positif";
    }

    if (!formData.stock) {
      newErrors.stock = "Stok harus diisi";
    } else if (
      isNaN(formData.stock) ||
      Number(formData.stock) < 0 ||
      !Number.isInteger(Number(formData.stock))
    ) {
      newErrors.stock = "Stok harus berupa bilangan bulat positif";
    }

    if (!formData.category_id) {
      newErrors.category_id = "Kategori harus dipilih";
    }

    if (!formData.vendor_id) {
      newErrors.vendor_id = "Vendor harus dipilih";
    }

    if (formData.image_url.trim() && !isValidUrl(formData.image_url.trim())) {
      newErrors.image_url = "URL gambar tidak valid";
    }

    return newErrors;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = async () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    create({
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      stock: parseInt(formData.stock),
      category_id: parseInt(formData.category_id),
      vendor_id: parseInt(formData.vendor_id),
      image_url: formData.image_url.trim() || null,
      is_active: formData.is_active,
    });
  };

  const handleCancel = () => {
    ConfirmationDialog.showWithNavigation({
      title: "Konfirmasi Batal",
      message:
        "Apakah Anda yakin ingin membatalkan? Data yang sudah diisi akan hilang.",
      navigateTo: "/admin/products",
      navigate,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <button
              onClick={() => navigate({ to: "/admin/products" })}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Kembali
            </button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Tambah Produk Baru
          </h1>
          <p className="text-gray-600">
            Lengkapi informasi produk yang akan ditambahkan
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-lg">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertCircle className="h-5 w-5 text-blue-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Catatan:</strong> Pastikan semua informasi produk sudah
                benar sebelum menyimpan. Produk yang ditambahkan akan langsung
                tampil di katalog jika status diatur aktif.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Package className="h-5 w-5 mr-2 text-blue-600" />
              Informasi Dasar
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Produk */}
              <div className="md:col-span-2">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Nama Produk <span className="text-red-500">*</span>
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
                  placeholder="Contoh: Paracetamol 500mg"
                  maxLength={255}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  {formData.name.length}/255 karakter
                </p>
              </div>

              {/* Deskripsi */}
              <div className="md:col-span-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Deskripsi Produk <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-colors ${
                    errors.description ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Jelaskan manfaat, kegunaan, dan informasi penting lainnya tentang produk..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* Kategori */}
              <div>
                <label
                  htmlFor="category_id"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Kategori <span className="text-red-500">*</span>
                </label>
                <select
                  id="category_id"
                  name="category_id"
                  value={formData.category_id}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.category_id ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Pilih Kategori</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.category_id && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.category_id}
                  </p>
                )}
              </div>

              {/* Vendor */}
              <div>
                <label
                  htmlFor="vendor_id"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Vendor <span className="text-red-500">*</span>
                </label>
                <select
                  id="vendor_id"
                  name="vendor_id"
                  value={formData.vendor_id}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.vendor_id ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Pilih Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.shop_name}
                    </option>
                  ))}
                </select>
                {errors.vendor_id && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.vendor_id}
                  </p>
                )}
                {vendors.length === 0 && (
                  <p className="mt-1 text-sm text-yellow-600">
                    Belum ada vendor yang disetujui
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Pricing & Stock */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-blue-600" />
              Harga & Stok
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Harga */}
              <div>
                <label
                  htmlFor="price"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Harga (Rp) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    Rp
                  </span>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.price ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="5000"
                    min="0"
                    step="100"
                  />
                </div>
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                )}
                {formData.price && !errors.price && (
                  <p className="mt-1 text-sm text-gray-500">
                    Rp {Number(formData.price).toLocaleString("id-ID")}
                  </p>
                )}
              </div>

              {/* Stok */}
              <div>
                <label
                  htmlFor="stock"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Stok <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      errors.stock ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="100"
                    min="0"
                    step="1"
                  />
                </div>
                {errors.stock && (
                  <p className="mt-1 text-sm text-red-600">{errors.stock}</p>
                )}
                {formData.stock && Number(formData.stock) < 10 && (
                  <p className="mt-1 text-sm text-yellow-600">
                    ⚠️ Stok rendah (dibawah 10)
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Image & Status */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <ImageIcon className="h-5 w-5 mr-2 text-blue-600" />
              Gambar & Status
            </h2>

            <div className="grid grid-cols-1 gap-6">
              {/* Image URL */}
              <div>
                <label
                  htmlFor="image_url"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  URL Gambar Produk
                </label>
                <input
                  type="url"
                  id="image_url"
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.image_url ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="https://example.com/image.jpg"
                />
                {errors.image_url && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.image_url}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-500">
                  Opsional. Masukkan URL gambar produk
                </p>

                {/* Image Preview */}
                {formData.image_url && isValidUrl(formData.image_url) && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Preview Gambar:
                    </p>
                    <div className="w-40 h-40 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
                      <img
                        src={formData.image_url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.innerHTML =
                            '<div class="w-full h-full flex items-center justify-center text-red-500"><p class="text-sm">Gagal memuat gambar</p></div>';
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Status Aktif */}
              <div>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      Produk Aktif
                    </span>
                    <p className="text-xs text-gray-500">
                      Produk yang aktif akan ditampilkan di katalog
                    </p>
                  </div>
                </label>
              </div>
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
              disabled={isPending}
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
                  Simpan Produk
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
