import { useContext } from "react"
import { Songpcontext } from "../Faseditst.context"
import { getsong, uploadsong } from "../Services/Fase.song"


export const usesong=()=>{
  const {loading,setloading,song,setsong}=useContext(Songpcontext)

  const handluploadsong=async(song,mood)=>{
    setloading(true)

    const response= await uploadsong(song,mood)
    setsong(response.data)

    setloading(false)


  }

  const handlegetsong=async(mood)=>{
    setloading(true);
    const respons = await getsong( mood );

    setsong(respons.song);

    setloading(false);
  }

  return {
    handluploadsong,
    handlegetsong,
    loading,
    song
  };
}
