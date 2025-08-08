import { useNavigate } from "react-router-dom";

const riwayatPesanan = [
  {
    namaMotor: "Yamaha XSR 155",
    tanggal: "2025-08-05",
    status: "Diproses", // Bisa: Diproses, Selesai, Dibatalkan
    kustomisasi: "Handlebar tinggi dan warna hitam doff",
  },
  {
    namaMotor: "Honda CB150X",
    tanggal: "2025-08-02",
    status: "Selesai",
    kustomisasi: "Warna hijau army, knalpot racing",
  },
];

const getStatusStyle = (status: string) => {
  switch (status) {
    case "Diproses":
      return "text-yellow-400";
    case "Selesai":
      return "text-green-400";
    case "Dibatalkan":
      return "text-red-400";
    default:
      return "text-gray-300";
  }
};

const Riwayat = () => {
  const navigate = useNavigate();

  const handleKembali = () => {
    navigate("/dashboard/motor");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-poppins p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">Riwayat Pemesanan</h1>
        <button
          onClick={handleKembali}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          ⬅ Kembali ke Katalog
        </button>
      </div>

      {riwayatPesanan.length === 0 ? (
        <p className="text-gray-400">Belum ada pesanan yang tercatat.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto bg-gray-800 rounded-lg">
            <thead>
              <tr className="bg-gray-700 text-left">
                <th className="px-4 py-2 border-b border-gray-600">Nama Motor</th>
                <th className="px-4 py-2 border-b border-gray-600">Tanggal Pesan</th>
                <th className="px-4 py-2 border-b border-gray-600">Status</th>
                <th className="px-4 py-2 border-b border-gray-600">Kustomisasi</th>
              </tr>
            </thead>
            <tbody>
              {riwayatPesanan.map((pesanan, index) => (
                <tr key={index} className="hover:bg-gray-700 transition">
                  <td className="px-4 py-2 border-b border-gray-700">{pesanan.namaMotor}</td>
                  <td className="px-4 py-2 border-b border-gray-700">{pesanan.tanggal}</td>
                  <td
                    className={`px-4 py-2 border-b border-gray-700 font-semibold ${getStatusStyle(
                      pesanan.status
                    )}`}
                  >
                    {pesanan.status}
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">{pesanan.kustomisasi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Riwayat;
