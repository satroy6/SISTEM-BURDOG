import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
interface Motor {
  id: number;
  nama: string;
  harga: number;
  deskripsi:string;
  modifikasi:string;
  spesifikasi: string;
  gambar: string;
}

const Motor = () => {
  const navigate = useNavigate();
  const [motors, setMotors] = useState<Motor[]>([]);
  const handlePesan = (motor: typeof motors[0]) => {
    navigate("/dashboard/pemesanan", { state: { motor } });
  };

  const handleKembali = () => {
    navigate("/dashboard");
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
  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">
          Katalog Motor Custom
        </h1>
        <button
          onClick={handleKembali}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          ⬅ Kembali
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {motors.map((motor, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition"
          >
            <img
              src={`http://localhost:5000/api/v1/upload/${motor.gambar}`}
              alt={motor.nama}
              className="w-full h-60 object-cover"
            />
            <div className="p-4 space-y-1">
              <h2 className="text-xl font-bold text-white">{motor.nama}</h2>
              
              <p className="text-sm italic text-gray-300">{motor.deskripsi}</p>
              <p className="text-white font-semibold">
                Rp {motor.harga.toLocaleString("id-ID")}
              </p>
              <p className="text-sm text-orange-400">
                Modifikasi: {motor.modifikasi}
              </p>
              <button
                onClick={() => handlePesan(motor)}
                className="mt-3 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded transition w-full"
              >
                🛒 Pesan Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Motor;
