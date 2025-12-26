import React from "react";

const Bid = ({ bidproduct }) => {
  // console.log(bidproduct)
  const { buyerEmail, buyerName, buyerbidprice, productimage } = bidproduct;

  return (
    <div className="flex flex-col md:flex-row items-center bg-white shadow-lg rounded-xl p-5 mb-4 hover:shadow-2xl transition-shadow duration-300">
      {/* Product Image */}
      <div className="w-full md:w-32 h-32 flex-shrink-0 mb-4 md:mb-0">
        <img
          src={productimage}
          alt={buyerName}
          className="w-full h-full object-cover rounded-lg border"
        />
      </div>

      {/* Buyer Info */}
      <div className="flex-1 md:ml-6">
        <h2 className="text-xl font-semibold text-gray-800">{buyerName}</h2>
        <p className="text-gray-500">{buyerEmail}</p>
        <p className="mt-2 text-green-600 font-bold text-lg">
          Bid Price: ${buyerbidprice}
        </p>
      </div>

      {/* Actions */}
      <div className="flex space-x-3 mt-4 md:mt-0">
        <button className="btn btn-sm btn-success">Accept</button>
        <button className="btn btn-sm btn-error">Reject</button>
      </div>
    </div>
  );
};

export default Bid;
