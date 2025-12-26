
import Footer from '../Footer/Footer';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../../Hools/useAuth';
import { useAxios } from '../../Hools/useAxios';
import { useAxiosVaryfiToken } from '../../Hools/useAxiosVaryfiToken';

const CreateProduct = () => {
    const {user}=useAuth();
    //-------not veryfi hook-------------
    // const axiosInstance=useAxios();
    // ----is veryfihook------
    const axiosveryfitoken=useAxiosVaryfiToken();

    console.log(user)

    // hendlecreate a product--
    const hendlecreateaproduct=(e)=>{
        e.preventDefault()
        const title=e.target.title.value;
        const img=e.target.img.value;
        const minprice = e.target.minprice.value;
        const maxprice = e.target.maxprice.value;
        console.log(title,img,minprice,maxprice)
        const newproduct={title,img,minprice,maxprice,
          name:user.displayName,
          email:user.email
        };
        console.log(newproduct)

        // axios and token veryfi hooks api---
        axiosveryfitoken.post('/products',newproduct)
        .then(data=>{
          console.log('veryfi data',data.data)
          if(data.data.insertedId){
            Swal.fire("new product added sucessfully");
          }
        })

        // // sarver-use axiosinstance hooks-
        // axiosInstance.post('/products',newproduct)
        // .then(data=>{
        //   if(data.data.insertedId){
        //     Swal.fire("new product added sucessfully");
        //   }
        // })

        // ---------------------------------------

        // // sarver-use only axios-
        // axios.post("https://smart-deals-project-bakend.vercel.app/products",newproduct)
        // .then(data=>{
        //     console.log('create a product',data.data)
        //     if(data.data.insertedId){
        //       Swal.fire("new product added sucessfully");
                
        //     }
        // })
    }
    return (
      <div>
        <div>
          <form onSubmit={hendlecreateaproduct}>
            <fieldset className="fieldset">
              <h1 className="font-bold text-3xl">
                Give Seller Your Offered Price
              </h1>
              {/* name */}
              <label className="label">title</label>
              <input
                name="title"
                type="text"
                className="input"
                placeholder="title"
              />

              {/* image url */}
              <label className="label">image url</label>
              <input
                name="img"
                type="text"
                className="input"
                placeholder="image url"
              />

              {/* min price */}
              <label className="lable"> Min price</label>
              <input
                type="number"
                className="input"
                name="minprice"
                placeholder="min price"
              />
              {/* max price */}
              <label className="lable"> Max price</label>
              <input
                type="number"
                className="input"
                name="maxprice"
                placeholder="max price"
              />

              <button
                type="submit" // ✅ must be submit
                className="btn btn-neutral mt-4"
              >
                Submit
              </button>
            </fieldset>
          </form>
        </div>
        <Footer></Footer>
      </div>
    );
};

export default CreateProduct;