import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Pembayaran {
  id: number;
  nama: string;
  total: string;
  buktiTransfer: string;
  status: "Baru" | "Diproses" | "Selesai";
}

const VerifikasiPembayaran = () => {
  const navigate = useNavigate();

  const [pembayaranList, setPembayaranList] = useState<Pembayaran[]>([
    {
      id: 1,
      nama: "Satria",
      total: "32.500.000",
      buktiTransfer: "/verifikasiPembayaran.png", // ⬅️ Gambar dari folder /public
      status: "Baru",
    },
    {
      id: 2,
      nama: "Dio",
      total: "37.000.000",
      buktiTransfer: "/verifikasiPembayaran.png", // ⬅️ Gambar dari internet
      status: "Diproses",
    },
  ]);

  const handleStatusUpdate = (id: number) => {
    const updatedList = pembayaranList.map((pembayaran) => {
      if (pembayaran.id === id) {
        let newStatus: Pembayaran["status"];
        if (pembayaran.status === "Baru") newStatus = "Diproses";
        else if (pembayaran.status === "Diproses") newStatus = "Selesai";
        else newStatus = "Selesai";
        return { ...pembayaran, status: newStatus };
      }
      return pembayaran;
    });

    setPembayaranList(updatedList);
    alert("✅ Status berhasil diperbarui!");
  };

  const handleKembali = () => {
    navigate("/admin/AdminDashboard");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white font-poppins">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">Verifikasi Pembayaran</h1>
        <button
          onClick={handleKembali}
          className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition"
        >
          ⬅ Kembali
        </button>
      </div>

      {pembayaranList.length === 0 ? (
        <p className="text-gray-400">Tidak ada bukti pembayaran yang masuk.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto bg-gray-800 rounded-lg">
            <thead>
              <tr className="bg-gray-700 text-left">
                <th className="px-4 py-2 border-b border-gray-600">ID</th>
                <th className="px-4 py-2 border-b border-gray-600">Nama</th>
                <th className="px-4 py-2 border-b border-gray-600">Total Bayar</th>
                <th className="px-4 py-2 border-b border-gray-600">Bukti Transfer</th>
                <th className="px-4 py-2 border-b border-gray-600">Status</th>
                <th className="px-4 py-2 border-b border-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pembayaranList.map((item) => (
                <tr key={item.id} className="hover:bg-gray-700 transition">
                  <td className="px-4 py-2 border-b border-gray-700">{item.id}</td>
                  <td className="px-4 py-2 border-b border-gray-700">{item.nama}</td>
                  <td className="px-4 py-2 border-b border-gray-700">Rp {item.total}</td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    <img
                      src={item.buktiTransfer}
                      alt={`Bukti ${item.nama}`}
                      className="w-32 h-20 object-cover rounded border"
                    />
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        item.status === "Baru"
                          ? "bg-yellow-500"
                          : item.status === "Diproses"
                          ? "bg-blue-500"
                          : "bg-green-500"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    {item.status !== "Selesai" && (
                      <button
                        onClick={() => handleStatusUpdate(item.id)}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1 rounded"
                      >
                        Ubah Status
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VerifikasiPembayaran;
