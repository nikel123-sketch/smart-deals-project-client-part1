import React, { useEffect, useState } from 'react';
import Footer from '../Footer/Footer';
import { useAxiosVaryfiToken } from '../../Hools/useAxiosVaryfiToken';
import { useAuth } from '../../Hools/useAuth';
import MyProductCard from './MyProductCard';

const MyProducts = () => {
    const [myproduct,setmyproduct]=useState([])
    console.log(myproduct)
    const axiosveryfitoken=useAxiosVaryfiToken();
    const {user}=useAuth();
    console.log(user)

    //--------
    useEffect(()=>{
        axiosveryfitoken.get(`/myproduct?email=${user.email}`)
        .then(data=>{
        setmyproduct(data.data)
    })
    },[axiosveryfitoken,user])
    
    return (
      <div>
        <div>
          <h1>my product: {myproduct.length}</h1>
          {myproduct.map((product) => (
            <MyProductCard
              myproduct={myproduct}
              setmyproduct={setmyproduct}
              key={product._id}
              product={product}
            ></MyProductCard>
          ))}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default MyProducts;