import { createLazyFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "../redux/slices/auth";
import bgImage from "/image/lorong-rs2.jpg";
import { login } from "../service/auth";
import { toast } from "react-toastify";

export const Route = createLazyFileRoute("/login")({
  component: Login, 
});

const getRedirectPath = (roleId) => {
  switch (roleId) {
    case 1: // Admin
      return "/admin";
    case 3: // Vendor
      return "/vendor";
    case 2: // User Biasa
    default:
      return "/"; // Arahkan ke halaman utama/dashboard user
  }
};
function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token, user } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (token) {
  //     navigate({ to: "/admin" });
  //   }
  // }, [navigate, token]);

  // const onSubmit = async (event) => {
  //   event.preventDefault();

  //   const body = {
  //     email,
  //     password,
  //   };

  //   const result = await login(body);
  //   if (result.success) {
  //     dispatch(setToken(result.data.token));

  //     navigate({ to: "/" });
  //     return;
  //   }

  //   toast.error(result?.message);
  // };

  // --- 1. Logic Redirect saat Komponen Dimuat ---
  useEffect(() => {
    // Jika token ada DAN user data sudah dimuat (user !== null)
    if (token && user) {
      // Arahkan berdasarkan role yang ada di state
      navigate({ to: getRedirectPath(user.role_id) });
    }
  }, [navigate, token, user]); // Tambahkan user ke dependency array
  // --- 2. Logic Submit Form ---

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    const body = {
      email,
      password,
    };

    try {
      const result = await login(body);

      if (result.success && result.data?.token && result.data?.user) {
        // 💡 SIMPAN USER DATA DAN TOKEN
        dispatch(setToken(result.data.token));
        dispatch(setUser(result.data.user)); // Simpan data user (termasuk role_id)

        toast.success("Login berhasil!");

        // REDIRECT SETELAH LOGIN BERHASIL
        const redirectPath = getRedirectPath(result.data.user.role_id);
        navigate({ to: redirectPath });
        return;
      }

      // Handle error dari backend
      toast.error(result?.message || "Kredensial tidak valid.");
    } catch (error) {
      toast.error("Terjadi kesalahan saat menghubungi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Holaaa!
        </h2>
        <p className="text-gray-600 text-center mb-6">Welcome to Medilink</p>

        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="masukkan email"
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="masukkan password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Masuk
          </button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Belum punya akun?{" "}
          <button
            onClick={() => navigate({ to: "/login" })}
            className="text-blue-600 hover:underline"
          >
            Dafar di sini
          </button>
        </p>
      </div>
    </div>
  );
}
