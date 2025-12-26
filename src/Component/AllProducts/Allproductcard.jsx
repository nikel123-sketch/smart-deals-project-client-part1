import React from 'react';
import { Link } from 'react-router';

const Allproductcard = ({product}) => {
    
    const { _id, image, name, brand, price, rating } = product;
    return (
      <div>
        <div className="max-w-sm bg-amber-50 rounded-xl shadow-md hover:shadow-xl transition">
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-cover rounded-t-xl"
          />

          <div className="bg-amber-100">
            <div className="p-4 space-y-2">
              <h2 className="text-lg font-semibold">{name}</h2>

              <p className="text-sm text-gray-500">
                Brand: <span className="font-medium">{brand}</span>
              </p>

              {/* ⭐ Dynamic Stars */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={i < rating ? "text-yellow-400" : "text-gray-300"}
                  >
                    ★
                  </span>
                ))}
                <span className="text-sm text-gray-500 ml-2">({rating})</span>
              </div>

              <p className="text-xl font-bold text-green-600">$ {price}</p>

              <Link
                to={`/productdetails/${_id}`}
                className="btn w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
};

export default Allproductcard;