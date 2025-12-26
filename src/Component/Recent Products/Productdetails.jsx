import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { AuthContex } from "../../Contex/AuthContex";
import Bid from "../Bid/Bid";
import axios from "axios";

const Productdetails = () => {
  const [bids,setbids]=useState([]);
  // console.log(bids)
  const bidref = useRef(null);
  const {user}=use(AuthContex);
  // console.log(user)

  const product = useLoaderData();
  
  const productid=product._id
  
  // all filed---
  const {
    _id,
    image,
    name,
    price,
    rating,
    category, // note pesllnig fi x
    maxPrice,
    minPrice,
    reviews,
    stock,
    description,
  } = product;

  // modelrefbtn--
  const bidmodalrefhendle = () => {
    bidref.current.showModal();
  };

  // bidsubmithendle
  const bidsubmithendle=(e)=>{
    e.preventDefault();
    const name=e.target.name.value;
    const email=e.target.email.value;
    const bidprice=e.target.bidprice.value;
    console.log(_id,email,name,bidprice)

    const newbiduser={
      productid:_id,
      productimage:image,
      buyerName:name,
      buyerEmail:email,
      buyerbidprice:bidprice
    }

    // database---
    fetch('https://smart-deals-project-bakend.vercel.app/bids',{
      method:'POST',
      headers:{
        "Content-Type": "application/json"
      },
      body:JSON.stringify(newbiduser)
    })
    .then(res=>res.json())
    .then(data=>{
      console.log(data)
      if(data.insertedId){
        alert('your bids submit sucessfull')
        bidref.current.close()

        const addbid=[...bids,newbiduser];
        addbid.sort((a,b)=>a.buyerbidprice - b.buyerbidprice)
        setbids(addbid)

      }
      
    })
  }


  // useeffect---
  useEffect(() => {
    
   axios.get(`https://smart-deals-project-bakend.vercel.app/bidbyproduct/${productid}`,{
    headers:{
        authorization:`Bearer ${user.accessToken}`
      }
   })
   .then(data=>{
    console.log('after axios data', data.data)
    setbids(data.data)
   })
  }, [productid,user]);


  // // useeffect---
  // useEffect(() => {
    
  //   fetch(`https://smart-deals-project-bakend.vercel.app/bidbyproduct/${productid}`,{
  //     headers:{
  //       authorization:`Bearer ${user.accessToken}`
  //     }
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       // console.log(data);
  //       setbids(data)
  //     });
  // }, [productid,user]);
  return (
    <div>
      <div className="max-w-4xl mx-auto p-6 bg-amber-400 rounded-lg shadow-md">
        {/* Product Image */}
        <img
          src={image}
          alt={name}
          className="w-full h-96 object-cover rounded-lg mb-6 bg-blue-300"
        />

        {/* Product Info */}
        <div className="space-y-3 bg-amber-100 p-5 rounded-2xl">
          <h1 className="text-3xl font-bold text-gray-800">{name}</h1>
          <p className="text-gray-600">
            Category: <span className="font-medium">{category}</span>
          </p>
          <p className="text-gray-600">
            Price Range: $ {minPrice} - $ {maxPrice}
          </p>
          <p className="text-2xl font-bold text-green-600">Price: $ {price}</p>

          {/* Rating */}
          <div className="flex items-center gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={
                  i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"
                }
              >
                ★
              </span>
            ))}
            <span className="text-gray-500 ml-2">({reviews} reviews)</span>
          </div>

          {/* Stock */}
          <p
            className={`font-medium ${
              stock > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {stock > 0 ? `${stock} items in stock` : "Out of stock"}
          </p>

          {/* Description */}
          <p className="text-gray-700 mt-4">{description}</p>

          {/* Button */}
          <button onClick={bidmodalrefhendle} className="btn btn-accent">
            I want buy this product
          </button>

          {/* modal btn */}
          <div>
            <dialog ref={bidref} className="modal modal-bottom sm:modal-middle">
              <div className="modal-box">
                {/* form */}
                <form onSubmit={bidsubmithendle}>
                  <fieldset className="fieldset">
                    <h1 className="font-bold text-3xl">
                      Give Seller Your Offered Price
                    </h1>
                    {/* name */}
                    <label className="label">Name</label>
                    <input
                      name="name"
                      type="text"
                      className="input"
                      placeholder="name"
                    />

                    {/* email */}
                    <label className="label">Email</label>
                    <input
                      defaultValue={user?.email}
                      readOnly
                      name="email"
                      type="email"
                      className="input"
                      placeholder="Email"
                    />

                    {/* bid price */}
                    <label className="lable"> Bid price</label>
                    <input
                      type="number"
                      className="input"
                      name="bidprice"
                      placeholder="bid price"
                    />

                    <button
                      type="submit" // ✅ must be submit
                      className="btn btn-neutral mt-4"
                    >
                      Submit
                    </button>
                  </fieldset>
                </form>
                {/* close btn */}
                <div className="modal-action">
                  <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn">Close</button>
                  </form>
                </div>
              </div>
            </dialog>
          </div>
        </div>
      </div>
      {/* **************************** */}

      {/* bid for products */}

      <div>
        <h1> Bids For This Products:{bids.length}</h1>

        <div>
          {bids.map((bidproduct) => (
            <Bid key={bidproduct._id} bidproduct={bidproduct}></Bid>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Productdetails;
