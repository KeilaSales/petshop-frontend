import { getToken } from "../seguranca/Autenticacao";

const API_URL = process.env.REACT_APP_ENDERECO_API;

export const loginAPI = async (objeto) => {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(objeto)
    });
    return await response.json();
};

export const cadastrarUsuarioAPI = async (objeto) => {
    const response = await fetch(`${API_URL}/usuario`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(objeto)
    });
    return await response.json();
};

export const getMeuUsuarioAPI = async () => {
    const response = await fetch(`${API_URL}/usuario`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": getToken()
        }
    });
    return await response.json();
};

export const updateMeuUsuarioAPI = async (objeto) => {
    const response = await fetch(`${API_URL}/usuario`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": getToken()
        },
        body: JSON.stringify(objeto)
    });
    return await response.json();
};