import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setUser,
  logout as reduxLogout,
} from "../../redux/slices/auth";
import { profile } from "../../service/auth";
import { Menu, X, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  // Ambil user dan token dari Redux
  const { user, token } = useSelector((state) => state.auth);

  // Helper untuk mendapatkan label peran
  const getRoleLabel = (roleId) => {
    switch (roleId) {
      case 1:
        return "Administrator";
      case 2:
        return "User";
      case 3:
        return "Vendor";
      default:
        return "Pengguna";
    }
  };

  // Logika Logout (menggunakan Redux action yang diimport sebagai reduxLogout)
  const handleLogout = useCallback(
    (event) => {
      if (event) event.preventDefault();
      dispatch(reduxLogout());
      navigate({ to: "/" });
    },
    [dispatch, navigate]
  );

  // Logika Ambil Profil (hanya jika token ada dan user state kosong)
  useEffect(() => {
    const getProfile = async () => {
      // Jika token ada, tapi user data hilang (misal setelah refresh)
      if (token && !user) {
        const result = await profile();
        if (result.success && result.data) {
          dispatch(setUser(result.data));
          return;
        }
        // Jika gagal, hapus token
        handleLogout();
      }
    };

    getProfile();
  }, [token, user, handleLogout]);

  const { location } = useRouterState();
  const currentPath = location.pathname;

  // Navigasi Publik yang Disederhanakan
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Catalog", path: "/catalog" },
    { label: "Feedback", path: "/feedback" }, // Tambahkan Feedback
  ];

  // Jangan render navbar pada route admin (asumsi admin menggunakan layout terpisah)
  if (currentPath.startsWith("/admin")) {
    return null;
  }

  // --- Komponen Item Navigasi Berulang ---
  const NavLinkItem = ({ item, isMobile = false }) => {
    const isActive = currentPath === item.path;
    const baseClass = isMobile
      ? "block px-4 py-3 rounded-lg text-sm font-medium transition-colors"
      : "px-4 py-2 rounded-full font-medium text-white transition-all duration-200";

    const activeClass = isMobile
      ? "bg-gradient-to-r from-[#009140] to-[#23D772] text-white"
      : "bg-gradient-to-r from-[#009140] to-[#23D772]";

    const inactiveClass = isMobile
      ? "text-gray-700 hover:bg-gray-100"
      : "hover:bg-blue-800 text-white";

    return (
      <Link
        key={item.path}
        to={item.path}
        onClick={() => setMenuOpen(false)}
        className={`${baseClass} ${isActive ? activeClass : inactiveClass}`}
      >
        {item.label}
      </Link>
    );
  };

  // --- Fungsi Render Akses Panel ---
  const renderAccessPanel = (isMobile = false) => {
    if (!user) return null;

    let panelLink = null;
    let panelLabel = "";

    if (user.role_id === 1) {
      // Admin
      panelLink = "/admin";
      panelLabel = "Admin Panel";
    } else if (user.role_id === 3) {
      // Vendor
      panelLink = "/vendor";
      panelLabel = "Vendor Dashboard";
    }

    if (!panelLink) return null;

    const baseClass = isMobile
      ? "bg-green-600 text-white px-4 py-3 rounded-lg text-center font-medium"
      : "bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium";

    return (
      <Link
        to={panelLink}
        onClick={() => setMenuOpen(false)}
        className={baseClass}
      >
        {panelLabel}
      </Link>
    );
  };

  // --- Fungsi Render User Info ---
  const renderUserInfo = (isMobile = false) => {
    if (!user) return null;

    const baseClass = isMobile
      ? "flex items-center gap-3 py-2"
      : "flex items-center gap-3";
    const profileTextClass = isMobile ? "text-sm" : "text-sm";

    return (
      <div className={baseClass}>
        <img
          src={user?.profile_picture || "/image/default-avatar.png"}
          alt="Profile"
          className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
        />
        <div className={profileTextClass}>
          <p className="font-medium text-gray-900">{user?.username}</p>
          <p className="text-gray-500">{getRoleLabel(user?.role_id)}</p>
        </div>
      </div>
    );
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <img
            src="/image/logo-panjang.png"
            alt="Logo"
            className="h-10 md:h-14"
          />
        </Link>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6">
          {/* Bagian 1: Navigasi Publik */}
          <div className="bg-blue-900 rounded-full px-2 py-1 flex gap-2">
            {navItems.map((item) => (
              <NavLinkItem key={item.path} item={item} />
            ))}
            {user && (
              <Link
                to="/orders"
                className="px-4 py-2 rounded-full font-medium text-white transition-all duration-200 hover:bg-blue-800"
              >
                Pesanan
              </Link>
            )}
            {user &&
              user.role_id === 2 && ( // Keranjang hanya untuk User biasa/Customer
                <Link
                  to="/cart"
                  className="px-4 py-2 rounded-full font-medium text-white transition-all duration-200 hover:bg-blue-800"
                >
                  <ShoppingCart size={20} className="inline mr-1" /> Keranjang
                </Link>
              )}
          </div>

          {/* Bagian 2: Akses Admin/Vendor */}
          {renderAccessPanel(false)}

          {/* Bagian 3: Info & Logout */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                {renderUserInfo(false)}
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  Log Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-4">
            {/* User Info (Mobile) */}
            {user && renderUserInfo(true)}

            {/* Navigasi (Mobile) */}
            <div className="flex flex-col gap-2 border-b pb-4">
              {navItems.map((item) => (
                <NavLinkItem key={item.path} item={item} isMobile={true} />
              ))}
              {user && (
                <NavLinkItem
                  item={{ label: "Pesanan", path: "/orders" }}
                  isMobile={true}
                />
              )}
              {user && user.role_id === 2 && (
                <NavLinkItem
                  item={{ label: "Keranjang", path: "/cart" }}
                  isMobile={true}
                />
              )}
            </div>

            {/* Akses Panel & Logout (Mobile) */}
            {renderAccessPanel(true)}

            {user ? (
              <button
                onClick={(e) => {
                  handleLogout(e);
                  setMenuOpen(false);
                }}
                className="text-left text-red-600 font-medium py-2"
              >
                Log Out
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-green-600 text-white px-4 py-3 rounded-lg text-center font-medium"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
