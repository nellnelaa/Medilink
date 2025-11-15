import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Select from "react-select";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../service/products";import { addItemToCart } from "../service/carts";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const Route = createFileRoute("/catalog")({
  component: Catalog,
});

function Catalog() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(null);
  const [brand, setBrand] = useState(null);
  const [priceRange, setPriceRange] = useState(null);
  const [searchName, setSearchName] = useState("");

  // Fetch data produk
  const { data: productData, isSuccess: isProductSuccess } = useQuery({
    queryKey: ["products", category, brand, priceRange, searchName],
    queryFn: () =>
      getProducts({
        category: category?.value,
        brand: brand?.value,
        price_range: priceRange?.value,
        search: searchName,
      }),
  });

  useEffect(() => {
    if (isProductSuccess && productData) {
      // pastikan data yang disimpan adalah array
      const safeData = Array.isArray(productData)
        ? productData
        : Array.isArray(productData?.data)
          ? productData.data
          : Array.isArray(productData?.products)
            ? productData.products
            : [];

      setProducts(safeData);
    }
  }, [productData, isProductSuccess]);

  // opsi filter
  const categoryOptions = [
    { value: "elektronik", label: "Elektronik" },
    { value: "fashion", label: "Fashion" },
    { value: "peralatan", label: "Peralatan" },
    { value: "lainnya", label: "Lainnya" },
  ];

  const brandOptions = [
    { value: "samsung", label: "Samsung" },
    { value: "apple", label: "Apple" },
    { value: "xiaomi", label: "Xiaomi" },
    { value: "lenovo", label: "Lenovo" },
  ];

  const priceRangeOptions = [
    { value: "low", label: "Di bawah 1 juta" },
    { value: "mid", label: "1 - 5 juta" },
    { value: "high", label: "Di atas 5 juta" },
  ];

  const filterProducts = () => {
    return products.filter((p) => {
      const matchCategory = !category || p.category === category.value;
      const matchBrand = !brand || p.brand === brand.value;
      const matchPrice =
        !priceRange ||
        (priceRange.value === "low" && p.price < 1000000) ||
        (priceRange.value === "mid" &&
          p.price >= 1000000 &&
          p.price <= 5000000) ||
        (priceRange.value === "high" && p.price > 5000000);

      const matchSearch =
        !searchName ||
        p.name?.toLowerCase().includes(searchName.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchName.toLowerCase());

      return matchCategory && matchBrand && matchPrice && matchSearch;
    });
  };

  const filtered = filterProducts();

  const handleAddToCart = async (productId, quantity) => {
    try {
      const result = await addItemToCart({ product_id: productId, quantity });
      if (result.success) {
        toast.success("Berhasil ditambahkan ke keranjang");
      } else {
        toast.error(result.message || "Gagal menambahkan ke keranjang");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat menambahkan ke keranjang");
    }
  };

  return (
    <div className="flex flex-row items-center max-w-6xl mx-auto">
      <div className="min-h-screen bg-white px-4 md:px-16 py-10 w-full">
        <h2 className="text-center text-xl md:text-2xl font-medium mb-6">
          Temukan berbagai{" "}
          <span className="font-bold text-[#003777]">produk unggulan</span>{" "}
          dengan kualitas terbaik dan{" "}
          <span className="font-bold text-[#003777]">harga bersaing</span>.
        </h2>

        {/* Filter Bar */}
        <div className="w-full grid grid-cols-2 md:flex md:flex-row md:items-center mt-5 gap-4 md:gap-6 mb-8 justify-between">
          <div className="col-span-2 md:flex md:flex-row w-full md:w-auto gap-4 md:gap-6 flex-1">
            <Select
              className="w-full md:w-48"
              options={categoryOptions}
              placeholder="Kategori"
              value={category}
              onChange={setCategory}
              isClearable
            />
            <Select
              className="w-full md:w-48"
              options={brandOptions}
              placeholder="Brand"
              value={brand}
              onChange={setBrand}
              isClearable
            />
            <Select
              className="w-full md:w-48"
              options={priceRangeOptions}
              placeholder="Harga"
              value={priceRange}
              onChange={setPriceRange}
              isClearable
            />
          </div>

          {/* Search Input */}
          <div className="col-span-2 md:w-64">
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filtered.length === 0 ? (
            <h1 className="text-center col-span-full">
              Tidak ada produk ditemukan.
            </h1>
          ) : (
            filtered.map((product) => (
              <ProductCard
                product={product}
                key={product.id}
                addToCart={handleAddToCart}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Catalog;
