import React from 'react';
import Navber from '../Component/Navber/Navber';
import { Outlet } from 'react-router';

const Rootlayout = () => {
    return (
        <div className='max-w-11/12 mx-auto'>
            <Navber></Navber>
           <Outlet></Outlet>
        </div>
    );
};

export default Rootlayout;