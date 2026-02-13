import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000, // 10 segundos para que no se cuelgue la UI
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Aquí podrías añadir lógica para detectar si la URL es maliciosa 
    // o inyectar headers de autenticación en el futuro.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance; // <--- ESTO ES LO QUE FALTA