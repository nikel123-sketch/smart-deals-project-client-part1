import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContex } from '../../Contex/AuthContex';

const Register = () => {
  const navigate = useNavigate();
  const { createuser, user, setuser, singinwithgoogle, setloding } =
    useContext(AuthContex);
  // console.log(user);

  const [error, seterror] = useState(null);

  // hendleregisterbtn
  const hendleregisterbtn = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    // console.log(name,email,password)

    createuser(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user)
        const newuser = {
          name: result.user.displayName,
          email: result.user.email,
        };
        // console.log(newuser)
        // database--
        fetch("https://smart-deals-project-bakend.vercel.app/users",{
          method:'POST',
          headers:{
             "Content-Type": "application/json"
          },
          body:JSON.stringify(newuser)
        })
        .then(res=>res.json())
        .then(data=>{
          console.log('database data',data)
        })
        setuser(user);
        setloding(false)
        seterror(null);
        navigate("/");
      })
      .catch((error) => {
        const errorMessage = error.message;
        seterror(errorMessage);
      });
  };

  //   hendlegooglebtn--
  const hendlegooglebtn=()=>{
    singinwithgoogle()
    .then(result=>{
        const user = result.user;
        const newuser={
          name:user.displayName,
          email:user.email
        }

        // database--
        fetch("https://smart-deals-project-bakend.vercel.app/users", {
          method:'POST',
          headers:{
             "Content-Type": "application/json"
          },
          body:JSON.stringify(newuser)
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("database data", data);
          });
      console.log(user)
        setuser(user)
        setloding(false)
        seterror(null)
        navigate('/')
    })
    .catch(error=>{
        const errorMessage = error.message;
        seterror(errorMessage)

    })
  }

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left"></div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-5xl font-bold">Register now!</h1>

            <form onSubmit={hendleregisterbtn}>
              <fieldset className="fieldset">
                {/* name */}
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="your name"
                />

                {/* email */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />

                {/* password */}
                <label className="label">Password</label>
                <input
                  name="password"
                  type="password"
                  className="input"
                  placeholder="Password"
                />

                <div>
                  {/* forget */}
                  <a className="link link-hover">Forgot password?</a>
                </div>

                <div>
                  {error && <p className="font-bold text-red-500">{error}</p>}
                </div>

                {/* login btn */}
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
            </form>

            {/* Google */}
            <button
              onClick={hendlegooglebtn}
              className="btn bg-white text-black border-[#e5e5e5]"
            >
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
            </button>

            {/* anather path */}
            <h1>
              Allrady have an accout
              <Link className="font-bold underline text-red-500" to={"/login"}>
                Login
              </Link>
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;