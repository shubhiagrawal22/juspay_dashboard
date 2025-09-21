import React from "react";

const products = [
  {
    name: "ASOS Ridley High Waist",
    price: 79.49,
    quantity: 82,
    amount: 6518.18,
  },
  {
    name: "Marco Lightweight Shirt",
    price: 128.5,
    quantity: 37,
    amount: 4754.5,
  },
  {
    name: "Half Sleeve Shirt",
    price: 39.99,
    quantity: 64,
    amount: 2559.36,
  },
  {
    name: "Lightweight Jacket",
    price: 20.0,
    quantity: 184,
    amount: 3680.0,
  },
  {
    name: "Marco Shoes",
    price: 79.49,
    quantity: 64,
    amount: 1965.81,
  },
];

const TopProductTable = () => {
  return (
    <div className="bg-[#F7F9FB] rounded-2xl p-6">
      <h3 className="text-sm font-semibold mb-4 font-inter">
        Top Selling Products
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="pb-2 text-xs font-normal text-[#1C1C1C66]">Name</th>
              <th className="pb-2 text-xs font-normal text-[#1C1C1C66]">Price</th>
              <th className="pb-2 text-xs font-normal text-[#1C1C1C66]">Quantity</th>
              <th className="pb-2 text-xs font-normal text-[#1C1C1C66]">Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, idx) => (
              <tr
                key={idx}
                className="border-b last:border-none border-none hover:bg-gray-100"
              >
                <td className="py-3 text-xs font-normal font-inter">{p.name}</td>
                <td className="py-3 text-xs font-normal font-inter">${p.price.toFixed(2)}</td>
                <td className="py-3 text-xs font-normal font-inter">{p.quantity}</td>
                <td className="py-3 text-xs font-normal font-inter">
                  ${p.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopProductTable;
