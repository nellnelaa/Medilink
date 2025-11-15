import { createFileRoute } from "@tanstack/react-router";
import {  useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  getFeedbacks,
  createFeedback,
  deleteFeedback,
} from "../service/feedbacks";

export const Route = createFileRoute("/feedback")({
  component: FeedbackPage,
});

function FeedbackPage() {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    text: "",
  });

  // Fetch data feedback
  const { data: feedbackData, isSuccess } = useQuery({
    queryKey: ["feedbacks"],
    queryFn: () => getFeedbacks(),
    onError: (err) => {
      toast.error(err.message || "Gagal memuat feedback");
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.text) {
      toast.error("Isi pesan feedback terlebih dahulu");
      return;
    }
    try {
      const result = await createFeedback(form);
      if (result.success) {
        toast.success("Feedback berhasil dikirim");
        setForm({ name: "", email: "", text: "" });
        queryClient.invalidateQueries(["feedbacks"]);
      } else {
        toast.error(result.message || "Gagal mengirim feedback");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat mengirim feedback");
    }
  };

  const handleDelete = async (id) => {
    try {
      const result = await deleteFeedback(id);
      if (result.success) {
        toast.success("Feedback berhasil dihapus");
        queryClient.invalidateQueries(["feedbacks"]);
      } else {
        toast.error(result.message || "Gagal menghapus feedback");
      }
    } catch (err) {
      console.error(err);
      toast.error("Terjadi kesalahan saat menghapus feedback");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-16 py-10 min-h-screen">
      <h2 className="text-2xl font-bold mb-6 text-center">Feedback Pengguna</h2>

      {/* Form Tambah Feedback */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-10"
      >
        <div className="mb-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nama (opsional)"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div className="mb-4">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email (opsional)"
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
        <div className="mb-4">
          <textarea
            name="text"
            value={form.text}
            onChange={handleChange}
            placeholder="Tulis feedback..."
            className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows={4}
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Kirim Feedback
        </button>
      </form>

      {/* List Feedback */}
      <div className="space-y-4">
        {isSuccess && feedbackData?.data?.length > 0 ? (
          feedbackData.data.map((fb) => (
            <div
              key={fb.id}
              className="bg-white p-4 rounded-lg shadow-md border flex justify-between items-start"
            >
              <div>
                <p className="font-semibold">{fb.name || "Anonim"}</p>
                <p className="text-gray-600 text-sm">{fb.email || "-"}</p>
                <p className="mt-2">{fb.text}</p>
                <p className="text-gray-400 text-xs mt-1">
                  {new Date(fb.created_at).toLocaleString("id-ID")}
                </p>
              </div>
              {/* <button
                onClick={() => handleDelete(fb.id)}
                className="text-red-500 font-semibold ml-4"
              >
                Hapus
              </button> */}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600">Belum ada feedback.</p>
        )}
      </div>
    </div>
  );
}

export default FeedbackPage;
