import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

interface Motor {
  id: number;
  nama: string;
  harga: number;
  deskripsi: string;
  modifikasi: string;
  spesifikasi: string;
  gambar: string;
}

const Pemesanan = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const motor = (location.state as { motor: Motor })?.motor;

  const [nama, setNama] = useState("");
  const [noHP, setNoHP] = useState("");
  const [alamat, setAlamat] = useState("");
  const [catatan, setCatatan] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  if (!motor) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p className="text-orange-400 text-lg">❌ Data motor tidak ditemukan.</p>
      </div>
    );
  }

  const handleKonfirmasi = () => {
    if (!nama || !noHP || !alamat) {
      alert("⚠️ Semua kolom wajib diisi kecuali catatan.");
      return;
    }

    setShowPopup(true);
  };

  const handleLanjut = () => {
    setShowPopup(false);
    navigate("/dashboard/pembayaran", {
  state: {
    motor,
    pemesan: {
      nama,
      noHP,
      alamat,
      catatan,
    },
  },
});

  };

  const handleKembali = () => {
    navigate("/dashboard/motor");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">Pemesanan Motor</h1>
        <button
          onClick={handleKembali}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          ⬅ Kembali
        </button>
      </div>

      {/* Motor Preview */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-6 mb-8">
        <img
          src={`http://localhost:5000/api/v1/upload/${motor.gambar}`}
          alt={motor.nama}
          className="w-full md:w-64 h-48 object-cover rounded"
        />
        <div>
          <h2 className="text-xl font-bold">{motor.nama}</h2>
          <p className="text-orange-300">{motor.modifikasi}</p>
          <p className="text-gray-300 italic">{motor.deskripsi}</p>
          <p className="text-white font-semibold mt-2">
            Rp {motor.harga.toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {/* Form Pemesanan */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-4 max-w-xl mx-auto">
        <div>
          <label className="block text-sm text-gray-300 mb-1">Nama Pemesan</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">No HP</label>
          <input
            type="tel"
            value={noHP}
            onChange={(e) => setNoHP(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Alamat</label>
          <textarea
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            rows={2}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-300 mb-1">Catatan / Kustomisasi</label>
          <textarea
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            rows={2}
            placeholder="Contoh: ubah knalpot, warna, dll."
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none"
          />
        </div>

        <button
          onClick={handleKonfirmasi}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition"
        >
          ✅ Konfirmasi Pesanan
        </button>
      </div>

      {/* Popup Virtual Account */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white text-gray-800 p-6 rounded-lg shadow-lg w-full max-w-sm text-center">
            <h2 className="text-lg font-semibold mb-4">Metode Pembayaran</h2>
            <p className="mb-2">Silakan transfer ke Virtual Account berikut:</p>
            <p className="text-lg font-bold text-orange-500 mb-4">
              8890 1234 5678 9999 (Burdog VA)
            </p>
            <button
              onClick={handleLanjut}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition"
            >
              Lanjut ke Pembayaran
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pemesanan;
