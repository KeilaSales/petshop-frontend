import { getToken } from "../seguranca/Autenticacao";

const API_URL = process.env.REACT_APP_ENDERECO_API;

export const getTutoresAPI = async () => {
  const response = await fetch(`${API_URL}/tutor`, {
    method: 'GET',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const getTutorPorCodigoAPI = async (codigo) => {
  const response = await fetch(`${API_URL}/tutor/${codigo}`, {
    method: 'GET',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const deleteTutorPorCodigoAPI = async (codigo) => {
  const response = await fetch(`${API_URL}/tutor/${codigo}`, {
    method: 'DELETE',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const cadastraTutorAPI = async (objeto, metodo) => {
  const response = await fetch(`${API_URL}/tutor`, {
    method: metodo,
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    },
    body: JSON.stringify(objeto)
  });
  const data = await response.json();
  return data;
};