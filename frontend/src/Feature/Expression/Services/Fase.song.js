import axios from "axios";


const api = axios.create({
  baseURL: 'http://localhost:3000/',
  withCredentials: true,
});


export const uploadsong=async(song,mood)=>{

  const formData = new FormData();

  formData.append('song', song);
  formData.append('mood', mood);

  const respons = api.post('/songs/uplodesongs',formData);
  return respons.data
}

export const getsong=async(mood)=>{

  console.log(mood);
  

 
  
  
  const respons = await api.get('/songs/getsong?mood=' + mood);

 
  
  return respons.data


}


