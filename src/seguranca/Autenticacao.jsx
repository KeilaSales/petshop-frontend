import { jwtDecode } from "jwt-decode";

const NOMEAPP = "petshop";

export const getToken = () => {
    const localStorageAutenticacao = localStorage.getItem(NOMEAPP + "/autenticacao");
    const autenticacao = localStorageAutenticacao ? JSON.parse(localStorageAutenticacao) : null;

    if (autenticacao === null || autenticacao.auth === false) {
        return null;
    }

    const decoded = jwtDecode(autenticacao.token);
    if (decoded.exp <= Math.floor(new Date() / 1000)) {
        logout();
        return null;
    }

    return autenticacao.token;
};

export const getUsuario = () => {
    const token = getToken();
    if (!token) return null;
    try {
        const decoded = jwtDecode(token);
        return decoded.usuario || decoded;
    } catch (e) {
        return null;
    }
};

export const gravaAutenticacao = (json) => {
    localStorage.setItem(NOMEAPP + "/autenticacao", JSON.stringify(json));
};

export const logout = () => {
    localStorage.removeItem(NOMEAPP + "/autenticacao");
};