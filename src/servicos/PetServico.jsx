import { getToken } from "../seguranca/Autenticacao";

const API_URL = process.env.REACT_APP_ENDERECO_API;

export const getPetsAPI = async () => {
  const response = await fetch(`${API_URL}/pet`, {
    method: 'GET',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const deletePetPorCodigoAPI = async (codigo) => {
  const response = await fetch(`${API_URL}/pet/${codigo}`, {
    method: 'DELETE',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const cadastraPetAPI = async (objeto, metodo) => {
  const response = await fetch(`${API_URL}/pet`, {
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