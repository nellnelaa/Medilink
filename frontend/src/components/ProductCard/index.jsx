import PropTypes from "prop-types";
import { useState, useEffect } from "react";

const ProductCard = ({ product, addToCart }) => {
  const [showModal, setShowModal] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showModal]);

  const handleAddToCart = () => {
    if (quantity <= 0 || quantity > product.stock) {
      alert(`Jumlah harus antara 1 hingga ${product.stock}`);
      return;
    }
    addToCart(product.id, quantity);
  };

  return (
    <>
      <div className="bg-white shadow-md rounded-xl overflow-hidden relative">
        {/* Gambar Produk */}
        <div className="relative">
          <img
            src={product.image || "/image/default-product.jpg"}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end text-white p-4">
            <h3 className="text-xl text-center font-bold">{product.name}</h3>
            <p className="text-sm mt-1 text-center">{product.category_name}</p>
          </div>
        </div>

        {/* Bagian bawah card */}
        <div className="p-4 flex flex-col gap-2">
          <div className="text-sm text-gray-600">
            <p className="font-medium">Harga:</p>
            <p>Rp {product.price?.toLocaleString("id-ID")}</p>
          </div>

          {/* Input Jumlah & Tombol Tambah ke Keranjang */}
          <div className="flex items-center justify-between mt-2">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border rounded px-2 py-1 w-16 text-center"
            />
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Tambah ke Keranjang
            </button>
          </div>

          {/* Tombol Detail */}
          <div className="flex justify-center mt-2">
            <img
              src="/image/arrow-detail.png"
              alt="Lihat Detail"
              className="w-10 h-10 cursor-pointer"
              onClick={() => setShowModal(true)}
            />
          </div>
        </div>
      </div>

      {/* Modal Detail Produk */}
      {showModal && (
        <div className="fixed inset-0 bg-gradient-to-t from-black/50 to-transparent backdrop-blur-xs flex justify-center items-center z-50">
          <div className="bg-white rounded-lg shadow-lg max-w-xl w-full p-6 relative">
            <button
              className="absolute top-2 right-3 text-gray-600 text-4xl p-2 hover:text-black"
              onClick={() => setShowModal(false)}
            >
              &times;
            </button>
            <h2 className="text-xl font-bold mb-3">{product.name}</h2>
            <img
              src={product.image || "/public/image/default-product.jpg"}
              alt={product.name}
              className="w-full h-55 object-cover rounded mb-3"
            />
            <p>
              <strong>Kategori:</strong> {product.category_name}
            </p>
            <p>
              <strong>Deskripsi:</strong> {product.description}
            </p>
            <p>
              <strong>Harga:</strong> Rp{" "}
              {product.price?.toLocaleString("id-ID")}
            </p>
            <p>
              <strong>Stok:</strong> {product.stock}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string,
    name: PropTypes.string,
    category_name: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.number,
    stock: PropTypes.number,
    tags: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number,
        tag_details: PropTypes.shape({
          tag: PropTypes.string,
        }),
      })
    ),
  }).isRequired,
  addToCart: PropTypes.func.isRequired,
};

export default ProductCard;
