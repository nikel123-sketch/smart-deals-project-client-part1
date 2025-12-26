import React from 'react';
import Footer from '../Footer/Footer';
import { useLoaderData } from 'react-router';
import Allproductcard from './Allproductcard';


const AllProducts = () => {
    const products=useLoaderData();
    // console.log(products)
    return (
      <div>
        <div className='grid grid-cols-3 gap-5 mt-5'>
          {products.map((product) => (
            <Allproductcard key={product._id} product={product}></Allproductcard>
          ))}
        </div>
        <Footer></Footer>
      </div>
    );
};

export default AllProducts;