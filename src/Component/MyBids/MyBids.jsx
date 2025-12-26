import React, { Suspense, use, useEffect, useState } from 'react';
import Footer from '../Footer/Footer';
import { AuthContex } from '../../Contex/AuthContex';
import Mybidscard from './Mybidscard';
import { useAxiosVaryfiToken } from '../../Hools/useAxiosVaryfiToken';
import { useAuth } from '../../Hools/useAuth';

const MyBids = () => {

    // const {user}=use(AuthContex);
    // ---------
    // hooks use--
    const {user}=useAuth();
    const axiosveryfitoken=useAxiosVaryfiToken();
    const [mybid,setmybid]=useState([])
    

    // useaxiosveryfitoken or hooks  useeffect---
    useEffect(()=>{
      axiosveryfitoken.get(`/mybids?buyerEmail=${user.email}`)
      .then(data=>{
        console.log(data.data)
        setmybid(data.data)
      })
    },[user,axiosveryfitoken])
    

    // -----------------------------------
    // // normal useeffect---
    // useEffect(()=>{
    //     if(user?.email){
    //         fetch(`https://smart-deals-project-bakend.vercel.app/mybids?buyerEmail=${user.email}`, {
    //           headers: {
    //             authorization: `bearer ${user.accessToken}`,
    //           },
    //         })
    //           .then((res) => res.json())
    //           .then((data) => {
    //             console.log(data);
    //             setmybid(data);
    //           });
    //     }
    // },[user])

    return (
      <div>
        <div>
          <h1 className="font-bold text-3xl text-center">
            my bids:{mybid.length}
          </h1>

          {mybid.map((mybidproduct) => (
            
              <Mybidscard
                mybid={mybid}
                setmybid={setmybid}
                key={mybidproduct._id}
                mybidproduct={mybidproduct}
              ></Mybidscard>
            
          ))}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default MyBids;