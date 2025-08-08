import { useNavigate } from "react-router-dom";

const VerifikasiPembayaran = () => {
  const navigate = useNavigate();

  // Data statik untuk dua pengguna
  const dataPembayaran = [
    {
      id: 1,
      namaPengguna: "Satria Nugraha",
      kontak: "081234567890",
      alamat: "Jl. Melati No. 10, Jakarta",
      kustomisasi: "Body airbrush + velg racing",
      motor: "Yamaha RX-King",
      harga: "Rp 25.000.000",
      tanggal: "2025-08-07",
      metode: "Transfer Bank",
      status: "Terverifikasi",
      bukti: "/verifikasiPembayaran.png",
    },
    {
      id: 2,
      namaPengguna: "Dio Ardiansyah",
      kontak: "089876543210",
      alamat: "Jl. Kenanga No. 21, Bandung",
      kustomisasi: "Stiker logo tim + knalpot racing",
      motor: "Honda CBR 250RR",
      harga: "Rp 37.000.000",
      tanggal: "2025-08-08",
      metode: "Transfer Bank",
      status: "Diproses",
      bukti: "/verifikasiPembayaran.png",
    },
  ];

  const handleKembali = () => {
    navigate("/admin/AdminDashboard");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white font-poppins">
      {/* Header dan tombol kembali */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">
          Verifikasi Pembayaran
        </h1>
        <button
          onClick={handleKembali}
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-white transition"
        >
          ← Kembali ke Dashboard
        </button>
      </div>

      {/* Loop data pembayaran */}
      {dataPembayaran.map((pembayaran) => (
        <div
          key={pembayaran.id}
          className="bg-gray-800 p-6 rounded shadow-lg max-w-3xl mx-auto mb-10 space-y-4"
        >
          <div>
            <span className="text-orange-400 font-semibold">
              ID Pembayaran:
            </span>{" "}
            #{pembayaran.id}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">
              Nama Pengguna:
            </span>{" "}
            {pembayaran.namaPengguna}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Kontak:</span>{" "}
            {pembayaran.kontak}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Alamat:</span>{" "}
            {pembayaran.alamat}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Kustomisasi:</span>{" "}
            {pembayaran.kustomisasi}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Nama Motor:</span>{" "}
            {pembayaran.motor}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Harga:</span>{" "}
            {pembayaran.harga}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">
              Tanggal Pembayaran:
            </span>{" "}
            {pembayaran.tanggal}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">
              Metode Pembayaran:
            </span>{" "}
            {pembayaran.metode}
          </div>
          <div>
            <span className="text-orange-400 font-semibold">Status:</span>{" "}
            <span
              className={`inline-block px-3 py-1 rounded font-semibold ${
                pembayaran.status === "Diproses"
                  ? "bg-yellow-500 text-black"
                  : pembayaran.status === "Terverifikasi"
                  ? "bg-green-500 text-white"
                  : "bg-red-500 text-white"
              }`}
            >
              {pembayaran.status}
            </span>
          </div>
          <div>
            <span className="text-orange-400 font-semibold block mb-2">
              Bukti Pembayaran:
            </span>
            <img
              src={pembayaran.bukti}
              alt={`Bukti ${pembayaran.namaPengguna}`}
              className="w-full max-w-sm rounded border"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default VerifikasiPembayaran;
