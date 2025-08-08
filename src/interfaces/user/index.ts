import axios from "axios";
import type { RegisterUser } from "../../pages/Register";
import type { LoginUser } from "../../pages/Login";

const userServiceInstance = axios.create({
    baseURL: 'http://localhost:3001/',
    timeout: 3000
});

export async function registerCaptcha(email: string, ) {
    return await userServiceInstance.get('/user/register-captcha', {
        params: {
          address: email
        }
    });
}

export async function register(registerUser: RegisterUser) {
    return await userServiceInstance.post('/user/register', registerUser);
}

export async function login(loginUser: LoginUser) {
    return await userServiceInstance.post('/user/login', loginUser);
}