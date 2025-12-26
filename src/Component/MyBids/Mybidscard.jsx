import React from "react";
import Swal from "sweetalert2";

const Mybidscard = ({ mybidproduct, setmybid, mybid }) => {
  // console.log(mybidproduct);
  const { buyerEmail, buyerName, productimage, buyerbidprice, _id } =
    mybidproduct;

  //   hendledeletebtn---
  const hendledeletebtn = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        console.log("now delete");
        fetch(`https://smart-deals-project-bakend.vercel.app/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });

              const reminingbids = mybid.filter((bid) => bid._id !== _id);
              setmybid(reminingbids);
            }
          });
      }
    });
  };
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

        <button
          onClick={() => hendledeletebtn(_id)}
          className="btn btn-sm btn-error"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Mybidscard;
