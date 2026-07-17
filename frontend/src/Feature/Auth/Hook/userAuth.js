import { useContext } from "react"
import { Authcontext } from "../auth.context.jsx"
import { login, registar } from "../Services/app.auth"

export const  useAuth=()=>{

  const context = useContext(Authcontext) 
 const {loading,setloading,user,setuser}=context


 const handlregistar=async(Username,password,email)=>{
  setloading(true)
  const respons=await registar(Username,password,email)
  setuser(respons.data)
  setloading(false)


 }
 

  const hendllogin = async (Username, password) => {
    setloading(true)
    const respons = await login(Username, password);
  console.log(respons.data);
  
    setuser(respons.data)
    setloading(false)
  };

  return{hendllogin,loading,user,handlregistar,setloading}

}
