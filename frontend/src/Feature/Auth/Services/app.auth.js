import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/',
  withCredentials: true,
});

export const registar=async(Username,password,email)=>{

  const respons = await api.post('auth/register',{Username,password,email})

  return respons.data
}

export const login = async (Username, password) => {
  const respons = await api.post('/auth/login', {
    Username,
    password,
  });
  console.log(respons.data);
  return respons.data;
};
