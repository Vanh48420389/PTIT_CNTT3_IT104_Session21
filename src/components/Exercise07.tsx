import React from "react";

export default function Exercise07() {
  return (
    <div className="flex justify-center items-center  ">
      <div className="grid grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="w-52 h-16 flex justify-center items-center rounded-lg text-white font-bold text-lg "
            style={{ backgroundColor: "rgb(217, 70, 239)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </div>
        ))}
      </div>
    </div>
  );
}
