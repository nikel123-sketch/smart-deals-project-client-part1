import { use } from "react"
import { AuthContex } from "../Contex/AuthContex"

export const useAuth=()=>{
    const authinfo=use(AuthContex);
    return authinfo;
}