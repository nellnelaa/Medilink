import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "react-toastify";
import { getCart, clearCart } from "../service/carts";
import { createOrder } from "../service/order";

export const Route = createFileRoute("/cart")({
  component: Cart,
});

function Cart() {
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const {
    data: cartData,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  const cartItems = isSuccess ? cartData.data?.cart_items || [] : [];

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + Number(item.products.price) * item.quantity,
    0
  );

  const handleBuy = () => {
    if (cartItems.length === 0) {
      toast.info("Keranjang masih kosong.");
      return;
    }
    setShowPaymentOptions(true);
  };

  const handlePayment = async (method) => {
    try {
      const request = {
        shipping_address: "Jl. Contoh No. 123, Mojokerto",
        payment_method: method,
      };

      // Panggil service
      const orderResult = await createOrder(request);

      // Debug log
      console.log("orderResult:", orderResult);

      if (orderResult.success) {
        // Kosongkan keranjang
        try {
          await clearCart();
        } catch (e) {
          console.error("Clear cart error:", e);
        }

        // Refetch orders supaya update halaman
        try {
          await refetch();
        } catch (e) {
          console.error("Refetch error:", e);
        }

        toast.success(
          `Transaksi berhasil menggunakan ${method.toUpperCase()}!`
        );
        setShowPaymentOptions(false);
      } else {
        toast.error(orderResult.message || "Transaksi gagal.");
      }
    } catch (err) {
      console.error("Payment error:", err);
      toast.error("Terjadi kesalahan pada transaksi.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 md:px-20">
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Keranjang Belanja
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-600">Keranjang masih kosong.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-300">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-3 border">No</th>
                    <th className="p-3 border">Nama Produk</th>
                    <th className="p-3 border text-center">Jumlah</th>
                    <th className="p-3 border text-right">Harga</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={item.id}>
                      <td className="p-3 border text-center">{index + 1}</td>
                      <td className="p-3 border">{item.products.name}</td>
                      <td className="p-3 border text-center">
                        {item.quantity}
                      </td>
                      <td className="p-3 border text-right">
                        Rp {Number(item.products.price).toLocaleString("id-ID")}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="3" className="p-3 font-bold text-right border">
                      Total (termasuk pajak)
                    </td>
                    <td className="p-3 border font-bold text-right">
                      Rp {totalPrice.toLocaleString("id-ID")}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-center mt-6">
              {!showPaymentOptions ? (
                <button
                  onClick={handleBuy}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Beli
                </button>
              ) : (
                <div className="mt-4 space-x-4">
                  <button
                    onClick={() => handlePayment("paypal")}
                    className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition"
                  >
                    Bayar via PayPal
                  </button>
                  <button
                    onClick={() => handlePayment("cash")}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Bayar di Toko
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
