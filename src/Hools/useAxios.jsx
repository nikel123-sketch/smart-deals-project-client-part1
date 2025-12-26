import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://smart-deals-project-bakend.vercel.app",
});

export const useAxios=()=>{
    return axiosInstance;
}
