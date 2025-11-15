import { createLazyFileRoute } from "@tanstack/react-router";
import "../index.css";
import bgImage from "/image/lorong-rs2.jpg";
import { useNavigate } from "@tanstack/react-router";
import wavyGroup from "/image/wavy-group3.png";


export const Route = createLazyFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero */}
      <div
        className="min-h-screen bg-cover bg-center flex flex-col items-center justify-start overflow-x-hidden"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="w-full flex justify-start ml-4 md:ml-[280px]">
          <div className="p-4 md:p-8 max-w-xl text-left">
            <h3
              className="text-2xl font-light text-white pt-50 italic"
              style={{ fontFamily: "Sofia Pro Light, sans-serif" }}
            >
              E-Comerce Medical Supplies & equipment
            </h3>
            <p className="mt-2 text-white font-semibold text-4xl">Medilink</p>

            <button
              onClick={() => navigate({ to: "/prestasi" })}
              href="/prestasi"
              className="mt-4 px-3 py-1 rounded text-white "
              style={{
                background: "linear-gradient(to right, #EA526F, #842E3F)",
              }}
            >
              Lihat Catalog
            </button>
          </div>
        </div>
      </div>

      {/* Sambutan Kepala Sekolah */}
      <section
        className="min-h-screen bg-[#eeeeee] flex flex-col items-center justify-center py-16 px-4 md:px-12 e overflow-x-hidden"
        style={{
          backgroundImage: "url('/image/wavy.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right bottom",
          backgroundSize: "contain",
        }}
      >
        {/* Judul section */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-12 md:mt-10">
          Selamat datang di Medilink
        </h1>

        {/* Konten dua kolom */}
        <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 md:mt-5 gap-8 items-start">
          {/* Kiri: Foto dan nama */}
          <div className="flex flex-col items-center md:items-center">
            <img
              src="/image/home.jpg"
              alt="Kepala Sekolah"
              className="w-64 h-auto rounded shadow-lg"
            />
          </div>

          {/* Kanan: Sambutan */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Kesehatan Anda, Prioritas Kami. Belanja Alat Kesehatan Terpercaya,
              Aman & Nyaman Online
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Temukan berbagai produk medis berkualitas, dari termometer digital
              hingga kursi roda travel. Semua kebutuhan kesehatan ada dalam
              gengguman Anda.
            </p>
          </div>
        </div>
        {/* <div className="flex justify-end items-end w-full mt-8">
          <img
            src="/image/wavy.png"
            alt=""
            className="w-100 h-100 md:w-60 md:h-60  rotate-350"
          />
        </div> */}
      </section>

      <div className="flex flex-col md:flex-row items-stretch w-full bg-[#eeeeee] relative">
        <div
          className="md:w-3/5 w-full px-4 md:px-20 bg-no-repeat bg-cover text-white p-6 md:p-10 z-10 relative"
          style={{
            backgroundImage: "url('/image/bg-new-update.png')",
          }}
        >
          <h2 className="text-xl md:text-3xl font-bold mt-20 mb-4">
            Tertarik Menjadi Mitra Vendor Kami?
          </h2>
          <h3 className="text-lg md:text-xl mb-4">
            Jika Anda adalah pemilik toko alat kesehatan dan ingin memperluas
            jangkauan pasar, bergabunglah dengan platform Online Shopping System
            (OSS) kami. Kami menyediakan dashboard khusus untuk mengelola toko
            dan produk Anda.
          </h3>
          <button
            onClick={() => navigate({ to: "/vendor-regist" })}
            href="/vendor-regist"
            className="mt-4 px-3 py-1 rounded text-white "
            style={{
              background: "linear-gradient(to right, #EA526F, #842E3F)",
            }}
          >
            Daftar vendor
          </button>
        </div>

        {/* Foto LDKS */}
        <div className="md:w-1/2 w-full -ml-6 md:-ml-33 z-0 hidden md:flex">
          <img
            src="/image/ldks.jpg"
            alt="Foto LDKS"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Hear What They Said */}
      <section
        className="relative w-full bg-no-repeat bg-cover bg-center overflow-hidden h-[1400px] md:h-[1200px]"
        style={{
          backgroundImage: `url(${wavyGroup})`,
        }}
      >
        <div
          className="absolute w-full h-full z-0"
          style={{
            background:
              "linear-gradient(to top, #0066DD 0%, rgba(0, 102, 221, 0) 40%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6 py-4 h-full flex flex-col  text-gray-800 mt-[-60px]">
          <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10 md:mb-20 mt-60">
            Hear What They Said!
          </h2>

          {/* Baris 1 - Muhammad Adeva */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-20">
            {/* Text */}
            <p className="md:w-1/2 text-center md:text-left text-sm md:text-base leading-relaxed">
              "Proses belanja sangat cepat dan mudah. Saya suka fitur pembayaran
              di tempat, membuat saya lebih tenang saat bertransaksi. Produk
              Termometer Digital DrPro-007 bekerja sempurna!"
            </p>
            {/* Foto dan Nama */}
            <div className="md:w-1/2 flex flex-col items-center md:items-start mt-6 md:mt-0 md:pl-40">
              <div className="text-pink-600 font-semibold text-lg">
                Bpk. Roni
              </div>
              <div className="text-s text-gray-700">Jakarta</div>
            </div>
          </div>

          {/* CTA */}
          <h3 className="mt-25 text-center text-xl md:text-4xl font-bold text-blue-700">
            Udah Siap Berbelanja?
          </h3>
        </div>
      </section>
    </>
  );
}
