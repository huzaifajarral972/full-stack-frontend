import React from 'react'
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div>
       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-6">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Welcome to My App
      </h1>
      <p className="text-lg md:text-xl text-gray-300 mb-8 text-center">
        This is your starting page. Please signup if you’re new or login if you already have an account.
      </p>

      <div className="flex gap-4">
        <Link
          to="/signup"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold"
        >
          Sign Up
        </Link>
        <Link
          to="/login"
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold"
        >
          Login
        </Link>
      </div>
    </div>
    </div>
  )
}

export default Welcome
