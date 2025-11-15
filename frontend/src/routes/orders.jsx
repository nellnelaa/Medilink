import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getOrdersByUser, cancelOrder } from "../service/order";

export const Route = createFileRoute("/orders")({
  component: OrderPage,
});

function OrderPage() {
  const {
    data: orders,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const data = await getOrdersByUser();
      return Array.isArray(data) ? data : [];
    },
    onError: (err) => {
      toast.error(err.message || "Gagal memuat pesanan");
    },
  });

  const handleCancelOrder = async (id, status) => {
    if (status !== "Pending") return;

    try {
      const result = await cancelOrder(id);
      if (result.success) {
        toast.success("Order berhasil dibatalkan");
        refetch();
      } else {
        toast.error(result.message || "Gagal membatalkan order");
      }
    } catch (err) {
      toast.error("Terjadi kesalahan saat membatalkan order");
    }
  };

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError) return <p className="text-center mt-10">Terjadi kesalahan!</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-16 py-10 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">Pesanan Saya</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600">Belum ada pesanan.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-4 rounded-lg shadow-md border"
            >
              <h3 className="font-bold text-lg mb-2">
                Order #{order.order_number}
              </h3>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Total:</strong> Rp{" "}
                {Number(order.total_amount).toLocaleString("id-ID")}
              </p>
              <p>
                <strong>Tanggal:</strong>{" "}
                {new Date(order.order_date).toLocaleDateString("id-ID")}
              </p>

              <div className="mt-2">
                <strong>Items:</strong>
                <ul className="list-disc list-inside">
                  {order.orders_item.map((item) => (
                    <li key={item.id}>
                      {item.products.name} x {item.quantity} = Rp{" "}
                      {(Number(item.price) * item.quantity).toLocaleString(
                        "id-ID"
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleCancelOrder(order.id, order.status)}
                disabled={order.status !== "Pending"}
                className={`mt-4 px-4 py-2 rounded font-semibold ${
                  order.status === "Pending"
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "bg-gray-400 text-gray-700 cursor-not-allowed"
                }`}
              >
                Batalkan Order
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderPage;
