import React, { use } from 'react';
import Resentproductscard from './Resentproductscard';

const RecentProducts = ({RecentProductspromise}) => {
    const resentproduct = use(RecentProductspromise);
    // console.log(resentproduct)
    return (
      <div className='grid grid-cols-3 gap-6 mt-5 mb-5'>
        {resentproduct.map((product) => (
          <Resentproductscard key={product.id} product={product}></Resentproductscard>
        ))}
      </div>
    );
};

export default RecentProducts;