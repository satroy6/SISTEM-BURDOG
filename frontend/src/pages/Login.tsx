import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo1.png"; 

const Login = () => {
  const [nama, setNama] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!nama.trim() || !kataSandi.trim() || !code.trim()) {
      alert("Semua field harus diisi!");
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, kataSandi, code }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.data.token);
        localStorage.setItem("is_logged_in", "true");
        localStorage.setItem("user", JSON.stringify(data.data.user));

        // 🔁 Redirect berdasarkan nama Admin atau User
        if (data.data.user.nama === "Admin") {
          navigate("/admin/AdminDashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        throw new Error(data.message || "Login gagal");
      }
    } catch (error) {
      alert((error as Error).message || "Terjadi kesalahan saat login");
    }
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center font-poppins">
      <div className="bg-gray-800 text-white rounded-2xl shadow-xl px-10 py-12 w-full max-w-md">
        <div className="flex justify-center mb-8">
          <img src={logo} alt="Logo Bengkel" className="w-20 h-20 object-contain" />
        </div>

        <h2 className="text-2xl font-bold text-center mb-6 text-orange-400">Login Bengkel</h2>

        <div className="flex flex-col gap-5">
          <div>
            <label htmlFor="nama" className="block mb-1 text-sm text-gray-300">Nama</label>
            <input
              id="nama"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full px-4 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label htmlFor="kataSandi" className="block mb-1 text-sm text-gray-300">Kata Sandi</label>
            <input
              id="kataSandi"
              type="password"
              value={kataSandi}
              onChange={(e) => setKataSandi(e.target.value)}
               placeholder="User ketik nama"
              className="w-full px-4 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <label htmlFor="code" className="block mb-1 text-sm text-gray-300">Kode</label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="User ketik 1"
              className="w-full px-4 py-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <button
            onClick={handleLogin}
            className="mt-6 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 rounded transition"
          >
            Masuk
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
