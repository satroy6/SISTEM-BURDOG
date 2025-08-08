import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

interface Motor {
  nama: string;
  harga: number;
  gambar: string;
  tipe?: string;
}

interface Pemesan {
  nama: string;
  noHP: string;
  alamat: string;
  catatan: string;
}

const Pembayaran = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { motor, pemesan } = location.state as { motor: Motor; pemesan: Pemesan };

  const [buktiTransfer, setBuktiTransfer] = useState<File | null>(null);
  const [statusPesanan, setStatusPesanan] = useState<string>("Menunggu Pembayaran");

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBuktiTransfer(file);
    }
  };

  const handleKonfirmasi = () => {
    if (!buktiTransfer) {
      alert("⚠️ Harap unggah bukti transfer terlebih dahulu!");
      return;
    }

    setStatusPesanan("Diproses");
    alert("✅ Pembayaran berhasil. Status pesanan akan diproses.");

    // Bagian `Maps` ke riwayat pemesanan dihapus
    // navigate("/dashboard/riwayat");
  };

  const handleKembali = () => {
    // Perubahan ada di sini: navigasi ke halaman katalog motor
    navigate("/dashboard/motor");
  };

  // Jika tidak ada data dari pemesanan
  if (!motor || !pemesan) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p className="text-orange-400 text-lg">❌ Data pembayaran tidak tersedia.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">Pembayaran</h1>
        <button
          onClick={handleKembali}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          ⬅ Kembali
        </button>
      </div>

      {/* Preview Motor */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-6 mb-8">
        <img
          src={`http://localhost:5000/api/v1/upload/${motor.gambar}`}
          alt={motor.nama}
          className="w-full md:w-64 h-48 object-cover rounded"
        />
        <div>
          <h2 className="text-xl font-bold">{motor.nama}</h2>
          <p className="text-orange-300">{motor.tipe || "Custom Motor"}</p>
          <p className="text-white font-semibold mt-2">
            Rp {motor.harga.toLocaleString("id-ID")}
          </p>
        </div>
      </div>

      {/* Info Pemesan */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 mb-6 space-y-2">
        <h3 className="text-lg font-semibold text-orange-300 mb-2">Data Pemesan</h3>
        <p><span className="text-gray-400">Nama:</span> {pemesan.nama}</p>
        <p><span className="text-gray-400">No HP:</span> {pemesan.noHP}</p>
        <p><span className="text-gray-400">Alamat:</span> {pemesan.alamat}</p>
        <p><span className="text-gray-400">Catatan:</span> {pemesan.catatan}</p>
      </div>

      {/* Status Pesanan */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-3 mb-6">
        <h3 className="text-lg font-semibold text-orange-300 mb-2">Status Pesanan</h3>
        <p className={`font-bold ${statusPesanan === 'Menunggu Pembayaran' ? 'text-yellow-400' : 'text-green-400'}`}>
          {statusPesanan}
        </p>
      </div>

      {/* Metode Pembayaran */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 space-y-3 mb-6">
        <h3 className="text-lg font-semibold text-orange-300 mb-2">Metode Pembayaran</h3>
        <p className="text-gray-300">Silakan transfer ke rekening berikut:</p>
        <p className="text-white font-bold text-lg">8890 1234 5678 9999</p>
        <p className="text-orange-500 font-semibold">a.n. Burdog Garage</p>
      </div>

      {/* Upload Bukti */}
      <div className="bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-orange-300 mb-3">Upload Bukti Transfer</h3>
        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="bg-gray-700 px-4 py-2 rounded text-white"
        />
        {buktiTransfer && (
          <p className="text-green-400 mt-2">✅ {buktiTransfer.name} telah dipilih</p>
        )}
      </div>

      <button
        onClick={handleKonfirmasi}
        className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded transition"
      >
        💳 Konfirmasi Pembayaran
      </button>
    </div>
  );
};

export default Pembayaran;