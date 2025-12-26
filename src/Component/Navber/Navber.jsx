import { use } from "react";
import { Link } from "react-router";
import { AuthContex } from "../../Contex/AuthContex";

const Navber = () => {
  const { user, singout } = use(AuthContex);
  // console.log(user);

  const links = (
    <>
      <Link to={"/"}>
        <li>Home</li>{" "}
      </Link>
      <Link to={"/allproducts"}>
        <li>Allproducts</li>{" "}
      </Link>
      <Link to={"/mybids"}>
        <li>MyBids</li>{" "}
      </Link>
      <Link to={"/createproduct"}>
        <li>CreateProduct</li>{" "}
      </Link>
      <Link to={"/myproducts"}>
        <li>MyProducts</li>{" "}
      </Link>
    </>
  );

  // logouthendle--
  const logouthendle=()=>{
      singout()
      .then((result)=>{
        alert('sing out successfully')
      })
     .catch((error)=>{
      alert('an error happened')
     })
  }
  return (
    <div className="flex justify-between p-3 bg-blue-200">
      {/* name */}
      <div>
        <h1>SmartDeals</h1>
      </div>

      {/* navber link-desktop */}
      <div>
        <ul className="flex gap-3">{links}</ul>
      </div>

      {/* login logout btn */}
      <div className="flex gap-2">
        {user ? (
          <Link onClick={logouthendle} to={"/login"}>
            <button>LogOut</button>
          </Link>
        ) : (
          <Link to={"/register"}>
            <button>SingIn</button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navber;
