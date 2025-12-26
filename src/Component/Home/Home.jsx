import React, { Suspense } from 'react';
import Banner from '../Banner/Banner';
import RecentProducts from '../Recent Products/RecentProducts';
import Footer from '../Footer/Footer';


const RecentProductspromise = fetch("https://smart-deals-project-bakend.vercel.app/resentproducts")
.then(res=>res.json())

const Home = () => {
    return (
      <div>
        <Banner></Banner>
        <Suspense fallback={<p>loading....</p>}>
          <RecentProducts
            RecentProductspromise={RecentProductspromise}
          ></RecentProducts>
        </Suspense>
        <Footer></Footer>
      </div>
    );
};

export default Home;