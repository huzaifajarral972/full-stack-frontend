import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Loader from "./loader";
import { EyeIcon, EyeOffIcon } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState("");
  const [loadingRedirect, setLoadingRedirect] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      const res = await axios.post(
        "https://full-stack-backend-2-3qb9.onrender.com/api/auth/login",
        {
          email,
          password,
        },
        {
          withCredentials: true,
        }
      );

      console.log("Login Response:", res.data);

      // Save token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      setLoadingRedirect(true);

      setTimeout(() => {
        navigate("/welcome"); // make sure you have this route in App.js
      }, 3000);

      setEmail("");
      setPassword("");
    } catch (err) {
      console.error("Login error:", err);
      setBackendError(
        err.response?.data?.msg || "Something went wrong, try again!"
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black to-yellow-400">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-black rounded-3xl shadow-lg p-8 w-96 h-auto"
      >
        <h1 className="text-2xl font-bold mb-2 text-white text-center">
          Welcome Back
        </h1>
        <p className="text-gray-300 mb-6 text-center">Login to your account</p>
        {loadingRedirect ? (
          <Loader />
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-3">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-full bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-3 relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 pr-10 border rounded-full bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-400"
              >
                {showPassword ? <EyeOffIcon size={20} /> : <EyeIcon size={20} />}
              </span>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Backend Error */}
            {backendError && (
              <p className="text-red-500 text-sm mb-2 text-center">
                {backendError}
              </p>
            )}

            {/* Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mb-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-full transition"
            >
              LOG IN
            </motion.button>
          </form>
        )}

        {/* Switch to signup */}
        <p className="text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-yellow-400 font-semibold cursor-pointer"
          >
            Sign up
          </span>
        </p>
        <div onClick={() => navigate("/")}>
          <button className="w-40 ml-20 mt-4 mb-4 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-full transition ">
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
