import React from "react";
import Swal from "sweetalert2";
import { useAxiosVaryfiToken } from "../../Hools/useAxiosVaryfiToken";

const MyProductCard = ({ product, setmyproduct, myproduct }) => {
  console.log(product);
  const axiosveryfitoken = useAxiosVaryfiToken();
  const { email, _id, img, maxprice, minprice, title } = product;

  //   myproductdeletehendle--
  const myproductdeletehendle = () => {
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
        axiosveryfitoken.delete(`/myproduct/${_id}`).then((data) => {
          console.log(data.data);
          if (data.data.deletedCount) {
            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });

            const remaningproduct = myproduct.filter(
              (deleteproduct) => deleteproduct._id !== _id
            );
            setmyproduct(remaningproduct)
            console.log(remaningproduct)
          }
        });
      }
    });
  };

  return (
    <div className="flex border rounded-lg shadow-md p-4 mb-4 bg-white items-center">
      {/* Product Image */}
      {img && (
        <img
          src={img}
          alt={title}
          className="w-32 h-32 object-cover rounded-md mr-4"
        />
      )}

      {/* Product Details */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-gray-500">Seller: {email}</p>
        <p className="text-gray-700">
          Price:{" "}
          <span className="font-medium">
            ${minprice} - ${maxprice}
          </span>
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2">
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Edit
        </button>

        <button
          onClick={myproductdeletehendle}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default MyProductCard;
