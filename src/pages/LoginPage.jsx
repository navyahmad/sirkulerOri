import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash,
  FaArrowRight,
  FaUser
} from "react-icons/fa";

// ✅ IMPORT LOGO (PATH KHUSUS PAGES)
import logo from "../assets/logoo.png";

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-cyan-50 flex items-center justify-center p-4">
      
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gray-300 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-200 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-10"
        >

          {/* Logo & Header */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
            className="text-center mb-8"
          >
            <motion.div
              whileHover={{ rotate: 15 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-100 to-white rounded-2xl shadow-lg mb-4 p-3 border-2 border-white"
            >
              {/* ✅ LOGO AMAN */}
              <img
                src={logo}
                alt="Sirkuler Logo"
                className="w-full h-full object-contain"
              />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Selamat Datang
            </h1>
            <p className="text-gray-600">
              Masuk ke platform ekonomi sirkular
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  required
                  className="w-full pl-12 pr-12 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-xl flex items-center justify-center space-x-2"
            >
              {isLoading ? "Memproses..." : (
                <>
                  <span>Masuk</span>
                  <FaArrowRight />
                </>
              )}
            </motion.button>
          </form>

          {/* Demo */}
          <button
            onClick={() => {
              setEmail("demo@sirkuler.com");
              setPassword("demo123");
            }}
            className="w-full mt-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl flex items-center justify-center space-x-2"
          >
            <FaUser />
            <span>Gunakan Akun Demo</span>
          </button>

          <p className="mt-6 text-center text-sm text-gray-600">
            Belum punya akun?{" "}
            <a className="text-emerald-700 font-semibold" href="#">
              Daftar Sekarang
            </a>
          </p>
        </motion.div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Prototipe • Email dan password bebas
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
