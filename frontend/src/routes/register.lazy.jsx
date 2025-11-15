import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "../redux/slices/auth";
import bgImage from "/image/lorong-rs2.jpg";
import { register } from "../service/auth";
import { toast } from "react-toastify";

export const Route = createLazyFileRoute("/register")({
  component: Register,
});

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    contact_no: "",
    paypal_id: "",
    profile_picture: null,
    role_id: 2,
  });

  useEffect(() => {
    if (token) navigate({ to: "/admin" });
  }, [navigate, token]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form);

    console.log("Register request body:", form);

    if (result.success) {
      toast.success("Registrasi berhasil!");
      dispatch(setToken(result.data.token));
      navigate({ to: "/" });
    } else {
      toast.error(result?.message || "Gagal registrasi!");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Buat Akun Baru
        </h2>
        <p className="text-gray-600 text-center mb-6">Welcome to Medilink</p>

        <form
          onSubmit={onSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="block text-gray-700 mb-1">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="masukkan username"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="masukkan email"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="masukkan password"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Tanggal Lahir</label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Jenis Kelamin</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
            >
              <option value="">Pilih gender</option>
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Kota</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="masukkan kota"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">Alamat</label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="alamat lengkap"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">No. Kontak</label>
            <input
              name="contact_no"
              value={form.contact_no}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="contoh: 08123456789"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1">
              PayPal ID (Opsional)
            </label>
            <input
              name="paypal_id"
              value={form.paypal_id}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="contoh: your@email.com"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-gray-700 mb-1">Foto Profil</label>
            <input
              type="file"
              name="profile_picture"
              accept="image/*"
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
            />
          </div>

          <div className="col-span-2 mt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
            >
              Daftar
            </button>
          </div>
        </form>

        <p className="text-center text-gray-600 mt-4">
          Sudah punya akun?{" "}
          <button
            onClick={() => navigate({ to: "/login" })}
            className="text-blue-600 hover:underline"
          >
            Masuk di sini
          </button>
        </p>
      </div>
    </div>
  );
}
