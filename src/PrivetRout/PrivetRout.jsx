import { use } from "react";
import { AuthContex } from "../Contex/AuthContex";
import { Navigate, useLocation } from "react-router";


const PrivetRout = ({ children }) => {
  const { user, loding } = use(AuthContex);
  console.log(user,loding)
  const location = useLocation();
  console.log(location)

  if (loding) {
    return <span className="loading loading-spinner text-success"></span>;
  }

  if (user) {
    return children;
  }

  return (
    <Navigate state={location?.pathname} to={'/register'} ></Navigate>
  );
};

export default PrivetRout;
