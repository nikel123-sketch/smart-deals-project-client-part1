import axios from "axios"
import { useAuth } from "./useAuth";
import { useEffect } from "react";



const instance = axios.create({
  baseURL: "https://smart-deals-project-bakend.vercel.app",
});
export const useAxiosVaryfiToken=()=>{
    const { user, singout } = useAuth();
    // set token in the header for all api call using axiosveryfitoken hook,
    useEffect(()=>{


      // Add a request interceptor
      const requestInterceptor = instance.interceptors.request.use((config) => {
        const token=user.accessToken;
        if(token){
            config.headers.authorization = `bearer ${user.accessToken}`;
        }
        
        return config;
      });

      // // Add a response interceptor--
      const responseInterceptor=instance.interceptors.response.use((res)=>{
        return res;
      },(error)=>{
        const status=error.status;
        if(status===401 || status===403){
            singout()
        }
      })

      return () => {
        instance.interceptors.request.eject(requestInterceptor);
        // ----
        instance.interceptors.request.eject(responseInterceptor);
      };
    },[user ,singout])
    return instance;

}

