import axios from 'axios';
import { getEnvVariables } from '../helpers';

const { VITE_API_URL = '' } = getEnvVariables();

// Todas las rutas del backend cuelgan de /api: se agrega si falta en la variable de entorno
const baseURL = VITE_API_URL.replace(/\/+$/, '').replace(/(\/api)?$/, '/api');

const serendipiaApi = axios.create({ baseURL });

// Interceptor para agregar token sin romper headers
serendipiaApi.interceptors.request.use((config) => {

    const token = localStorage.getItem('token');

    if (token) {
        config.headers['x-token'] = token;
    }

    return config;
});

export default serendipiaApi;
