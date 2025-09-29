import React from "react";

function Loader() {
  return (
    <div className="flex flex-col items-center justify-center h-60">
      <div className="loader"></div>
      <p className="text-yellow-600 mt-4 font-semibold">
        Redirecting to login...
      </p>
    </div>
  );
}

export default Loader;
