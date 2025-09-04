import React from "react";

export default function Exercise08() {
  const items = ["01", "02", "03"];

  return (
    <div className="p-8 flex flex-col gap-10 ">
      <div>
        <h2 className="mb-2 font-semibold">Hình 1.1. Các phần tử nằm bên trái</h2>
        <div className="flex justify-start gap-4 p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Hình 1.2. Các phần tử nằm bên phải</h2>
        <div className="flex justify-end gap-4 p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Hình 1.3. Các phần tử nằm ở giữa</h2>
        <div className="flex justify-center gap-4 p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Hình 1.4. Các phần tử giãn ra hai bên</h2>
        <div className="flex justify-between p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Hình 1.5. Các phần tử giãn đều 2 bên</h2>
        <div className="flex justify-around p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-2 font-semibold">Hình 1.6. Các phần tử giữa đều</h2>
        <div className="flex justify-evenly p-4 border rounded ">
          {items.map((item) => (
            <div
              key={item}
              className="w-12 h-12 flex justify-center items-center bg-blue-500 text-white font-bold rounded"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
