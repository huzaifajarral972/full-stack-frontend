import React from 'react'
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Getstated() {
  const navigate = useNavigate()
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black to-yellow-400">
      {/* animated card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="bg-black rounded-3xl shadow-lg p-8 w-96 h-96 text-center flex flex-col justify-center"
      >
        <h1 className="text-2xl font-bold mb-2 text-white">Get Started</h1>
        <p className="text-white mb-6">Start with sign up or sign in</p>

        {/* animated buttons */}
        <motion.button
        onClick={()=> navigate("/signup")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mb-4 bg-yellow-400 hover:bg-yellow-700 text-black font-semibold py-2 rounded-full transition"
        >
          SIGN UP
        </motion.button>

        <motion.button
          onClick={()=> navigate("/login")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gray-200 hover:bg-gray-800 text-black hover:text-white font-semibold py-2 rounded-full transition"
        >
          LOG IN
        </motion.button>
      </motion.div>
    </div>
  )
}

export default Getstated
