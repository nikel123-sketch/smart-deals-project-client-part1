import { createBrowserRouter } from "react-router";
import Rootlayout from "../Layout/Rootlayout";
import Home from "../Component/Home/Home";
import AllProducts from "../Component/AllProducts/AllProducts";
import MyBids from "../Component/MyBids/MyBids";
import CreateProduct from "../Component/CreateProduct/CreateProduct";
import MyProducts from "../Component/MyProducts/MyProducts";
import Login from "../Component/Login/Login";
import Register from "../Component/Register/Register";
import Productdetails from "../Component/Recent Products/Productdetails";
import PrivetRout from "../PrivetRout/PrivetRout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "allproducts",
        loader: () => fetch("https://smart-deals-project-bakend.vercel.app/products"),
        
        element: <PrivetRout><AllProducts></AllProducts></PrivetRout>,
      },
      {
        path: "mybids",
        element: (
          <PrivetRout>
            <MyBids></MyBids>
          </PrivetRout>
        ),
       
      },
      {
        path: "createproduct",
       
        element: (
          <PrivetRout>
            <CreateProduct></CreateProduct>
          </PrivetRout>
        ),
      },
      {
        path: "myproducts",
        
        element: (
          <PrivetRout>
            <MyProducts></MyProducts>
          </PrivetRout>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
        
      },
      {
        path: `productdetails/:id`,
        loader: ({ params }) =>
          fetch(`https://smart-deals-project-bakend.vercel.app/products/${params.id}`),
        // Component: Productdetails,
        element: (
          <PrivetRout>
            <Productdetails></Productdetails>
          </PrivetRout>
        ),
      },
    ],
  },
]);