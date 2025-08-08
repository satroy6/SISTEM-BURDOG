import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import axios from "axios";

interface Motor {
  id: number;
  nama: string;
  harga: number;
  deskripsi: string;
  modifikasi: string;
  spesifikasi: string;
  gambar: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [motors, setMotors] = useState<Motor[]>([]);

  // Fungsi untuk logout
  const handleLogout = () => {
    // Hapus token otentikasi dari local storage untuk mengakhiri sesi
    localStorage.removeItem("token");
    // Arahkan pengguna kembali ke halaman login
    navigate("/login");
  };

  const handleLihatKatalog = () => {
    // Navigasi ke halaman katalog motor
    navigate("/dashboard/motor");
  };

  useEffect(() => {
    fetchMotors();
  }, []);

  const fetchMotors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/v1/motor");
      setMotors(res.data);
    } catch (error) {
      console.error("Gagal mengambil data motor:", error);
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3, // tampilkan 3 gambar sekaligus
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-6 flex flex-col items-center relative">
      {/* Tombol Logout */}
      <button
        onClick={handleLogout}
        className="absolute top-6 right-6 bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white transition"
      >
        🚪 Logout
      </button>

      <h1 className="text-4xl font-bold text-orange-400 text-center mb-4">
        BURDOG GARAGE
      </h1>
      <p className="text-gray-300 text-center mb-6 max-w-xl">
        Selamat datang di dunia motor custom! Temukan koleksi terbaik kami untuk memenuhi gaya dan performa berkendara Anda.
      </p>

      <div className="w-full max-w-7xl px-4 mb-8">
        <Slider {...settings}>
          {motors.map((motor, index) => (
            <div key={index} className="px-2">
              <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg h-full">
                <img
                  src={`http://localhost:5000/api/v1/upload/${motor.gambar}`}
                  alt={motor.nama}
                  className="w-full h-72 object-cover"
                />
                <div className="p-4 space-y-1">
                  <h3 className="text-xl font-semibold text-white">{motor.nama}</h3>
                  <p className="text-gray-300 italic">{motor.deskripsi}</p>
                  <p className="text-white font-bold">
                    Rp {motor.harga.toLocaleString("id-ID")}
                  </p>
                  <p className="text-sm text-orange-400">
                    Modifikasi: {motor.modifikasi}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <button
        onClick={handleLihatKatalog}
        className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded text-white transition"
      >
        🔍 Lihat Katalog Motor
      </button>
    </div>
  );
};

export default Dashboard;