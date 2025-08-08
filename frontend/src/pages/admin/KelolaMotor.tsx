import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Motor {
  id: number;
  nama: string;
  harga: number;
  spesifikasi: string;
  gambar: string;
}

const KelolaMotor = () => {
  const [motors, setMotors] = useState<Motor[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nama: "",
    harga: "",
    spesifikasi: "",
    kustomisasi:"",
    gambar: null as File | null
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        gambar: file
      }));
    }
  };

  const resetForm = () => {
    setFormData({
      nama: "",
      harga: "",
      spesifikasi: "",
      kustomisasi:"",
      gambar: null
    });
  };

  const handleSubmitMotor = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nama || !formData.harga || !formData.spesifikasi || !formData.gambar) {
      alert("⚠️ Semua kolom wajib diisi!");
      return;
    }

    setIsLoading(true);

    const submitData = new FormData();
    submitData.append("nama", formData.nama);
    submitData.append("harga", formData.harga);
    submitData.append("tipe", "Custom");
    submitData.append("deskripsi", formData.spesifikasi);
    submitData.append("modifikasi", formData.kustomisasi);
    submitData.append("gambar", formData.gambar);

    try {
      await axios.post("http://localhost:5000/api/v1/motor", submitData);
      alert("✅ Motor berhasil ditambahkan!");
      fetchMotors();
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Gagal menambahkan motor:", error);
      alert("❌ Terjadi kesalahan saat menambahkan motor");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMotor = async (id: number) => {
    const konfirmasi = confirm("Yakin ingin menghapus motor ini?");
    if (!konfirmasi) return;

    try {
      await axios.delete(`http://localhost:5000/api/v1/motor/${id}`);
      alert("✅ Motor berhasil dihapus!");
      fetchMotors();
    } catch (error) {
      console.error("Gagal menghapus:", error);
      alert("❌ Gagal menghapus motor");
    }
  };

  const handleKembali = () => {
    navigate("/admin/AdminDashboard");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white font-poppins">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-orange-400">Kelola Motor</h1>
        <button
          onClick={handleKembali}
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded text-white transition"
        >
          ← Kembali ke Dashboard
        </button>
      </div>

      <button
        onClick={() => setShowModal(true)}
        className="mb-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition"
      >
        + Tambah Motor
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md mx-4 border border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-orange-400">Tambah Motor Baru</h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitMotor} className="space-y-4">
              <div>
                <label htmlFor="nama" className="block text-sm font-medium text-gray-300 mb-1">
                  Nama Motor
                </label>
                <input
                  type="text"
                  id="nama"
                  name="nama"
                  value={formData.nama}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-orange-500"
                  placeholder="Masukkan nama motor"
                  required
                />
              </div>

              <div>
                <label htmlFor="harga" className="block text-sm font-medium text-gray-300 mb-1">
                  Harga Motor
                </label>
                <input
                  type="number"
                  id="harga"
                  name="harga"
                  value={formData.harga}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-orange-500"
                  placeholder="Masukkan harga motor"
                  required
                />
              </div>

              <div>
                <label htmlFor="spesifikasi" className="block text-sm font-medium text-gray-300 mb-1">
                  Spesifikasi Motor
                </label>
                <textarea
                  id="spesifikasi"
                  name="spesifikasi"
                  value={formData.spesifikasi}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-orange-500 resize-none"
                  placeholder="Masukkan spesifikasi motor"
                  required
                />
              </div>
              <div>
                <label htmlFor="kustomisasi" className="block text-sm font-medium text-gray-300 mb-1">
                  Kustomisasi
                </label>
                <input
                  type="text"
                  id="kustomisasi"
                  name="kustomisasi"
                  value={formData.kustomisasi}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-orange-500"
                  placeholder="Masukkan detail kustomisasi"
                  required
                />
              </div>

              <div>
                <label htmlFor="gambar" className="block text-sm font-medium text-gray-300 mb-1">
                  Gambar Motor
                </label>
                <input
                  type="file"
                  id="gambar"
                  name="gambar"
                  onChange={handleFileChange}
                  accept="image/*"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white focus:outline-none focus:border-orange-500 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-orange-500 file:text-white hover:file:bg-orange-600"
                  required
                />
                {formData.gambar && (
                  <p className="text-sm text-gray-400 mt-1">
                    File dipilih: {formData.gambar.name}
                  </p>
                )}
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded transition"
                  disabled={isLoading}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded transition disabled:opacity-50"
                  disabled={isLoading}
                >
                  {isLoading ? "Menyimpan..." : "Tambah Motor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {motors.length === 0 ? (
        <p className="text-gray-400">Belum ada data motor.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto bg-gray-800 rounded-lg">
            <thead>
              <tr className="bg-gray-700 text-left">
                <th className="px-4 py-2 border-b border-gray-600">ID</th>
                <th className="px-4 py-2 border-b border-gray-600">Nama</th>
                <th className="px-4 py-2 border-b border-gray-600">Harga</th>
                <th className="px-4 py-2 border-b border-gray-600">
                  Spesifikasi
                </th>
                <th className="px-4 py-2 border-b border-gray-600">Gambar</th>
                <th className="px-4 py-2 border-b border-gray-600">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {motors.map((motor) => (
                <tr key={motor.id} className="hover:bg-gray-700 transition">
                  <td className="px-4 py-2 border-b border-gray-700">
                    {motor.id}
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    {motor.nama}
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    Rp {motor.harga.toLocaleString("id-ID")}
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    {motor.spesifikasi}
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    <img
                      src={`http://localhost:5000/api/v1/upload/${motor.gambar}`}
                      alt={motor.nama}
                      className="w-32 h-20 object-cover rounded border"
                    />
                  </td>
                  <td className="px-4 py-2 border-b border-gray-700">
                    <button
                      onClick={() => handleDeleteMotor(motor.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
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

export default KelolaMotor;