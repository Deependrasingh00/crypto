import { useState } from "react";
import {
  FaBitcoin,
  FaEnvelope,
  FaLock,
  FaUser,
  FaArrowRight,
} from "react-icons/fa";

export default function LoginRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-[#020817] text-white overflow-hidden flex items-center justify-center px-6 py-20 relative">
      {/* BLUR EFFECTS */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* MAIN CONTAINER */}
      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-14 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-8">
            <FaBitcoin />
            SECURE CRYPTO PLATFORM
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Welcome To <br />
            <span className="text-cyan-400">
              CryptoX
            </span>
          </h1>

          <p className="text-gray-400 text-lg mt-8 leading-8 max-w-xl">
            Trade cryptocurrency securely with real-time market analytics,
            blockchain protection and lightning-fast transactions.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 mt-12">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-lg">
              <h2 className="text-3xl font-bold text-cyan-400">
                10M+
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Active Users
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-lg">
              <h2 className="text-3xl font-bold text-cyan-400">
                120+
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Countries
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-center backdrop-blur-lg">
              <h2 className="text-3xl font-bold text-cyan-400">
                $50B+
              </h2>

              <p className="text-gray-400 mt-2 text-sm">
                Volume
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-8 md:p-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-6">
              <FaBitcoin className="text-cyan-400 text-4xl" />
            </div>

            <h2 className="text-4xl font-bold">
              Create Account
            </h2>

            <p className="text-gray-400 mt-3">
              Start your crypto journey today
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* NAME */}
            <div>
              <label className="text-sm text-gray-400 mb-3 block">
                Full Name
              </label>

              <div className="flex items-center bg-[#0B1120] border border-white/10 rounded-2xl px-5 py-4 focus-within:border-cyan-400 transition-all duration-300">
                <FaUser className="text-cyan-400 text-lg" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="bg-transparent outline-none w-full ml-4 text-white placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-400 mb-3 block">
                Email Address
              </label>

              <div className="flex items-center bg-[#0B1120] border border-white/10 rounded-2xl px-5 py-4 focus-within:border-cyan-400 transition-all duration-300">
                <FaEnvelope className="text-cyan-400 text-lg" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="bg-transparent outline-none w-full ml-4 text-white placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-400 mb-3 block">
                Password
              </label>

              <div className="flex items-center bg-[#0B1120] border border-white/10 rounded-2xl px-5 py-4 focus-within:border-cyan-400 transition-all duration-300">
                <FaLock className="text-cyan-400 text-lg" />

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="bg-transparent outline-none w-full ml-4 text-white placeholder:text-gray-500"
                  required
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/20"
            >
              Create Account
              <FaArrowRight />
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="text-center text-gray-400 mt-8">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-cyan-400 hover:text-cyan-300 transition-all duration-300"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}