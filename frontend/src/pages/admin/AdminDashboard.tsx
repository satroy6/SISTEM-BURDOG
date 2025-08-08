import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const menus = [
    {
      title: "Kelola Motor",
      description: "Tambah, edit, dan hapus motor katalog.",
      path: "/admin/kelola-motor",
    },
    {
      title: "Verifikasi Pembayaran",
      description: "Periksa bukti transfer user.",
      path: "/admin/verifikasi-pembayaran",
    },
    {
      title: "Detail Pembayaran",
      description: "Lihat dan konfirmasi status pembayaran.",
      path: "/admin/detail-pembayaran",
    },
  ];

  const handleLogout = () => {
    // Hapus token dari localStorage
    localStorage.removeItem("token"); // atau apapun key token kamu
    // Arahkan ke halaman login
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black p-8 text-white font-poppins">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400 text-center w-full">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition absolute right-8 top-8"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menus.map((menu, index) => (
          <div
            key={index}
            onClick={() => navigate(menu.path)}
            className="cursor-pointer bg-gray-800 hover:bg-gray-700 p-6 rounded-2xl shadow-lg transition transform hover:-translate-y-1 hover:shadow-orange-500/50"
          >
            <h2 className="text-xl font-semibold text-orange-300 mb-2">{menu.title}</h2>
            <p className="text-gray-300 text-sm">{menu.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
