import axios, { AxiosInstance, AxiosResponse } from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const BASE_URL = 'https://assessment.ksensetech.com/api';
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error('API_KEY is missing from .env');
}

export const apiClient: AxiosInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});
