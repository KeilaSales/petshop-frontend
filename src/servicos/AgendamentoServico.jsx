//serviços = Contêm as funções fetch que fazem as 
// chamadas GET, POST, PUT e DELETE para a URL da API backend.
import { getToken } from "../seguranca/Autenticacao";

const API_URL = process.env.REACT_APP_ENDERECO_API;

export const getAgendamentosAPI = async () => {
  const response = await fetch(`${API_URL}/agendamento`, {
    method: 'GET',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};  

//export const getAgendamentoPorCodigoAPI = async (codigo) => {
//  const response = await fetch(`${API_URL}/agendamento/${codigo}`, {
 //   method: 'GET',
//    headers: { 'Content-Type': 'application/json', 'Authorization': getToken() }
 // });
// const data = await response.json();
 // return data;
//};

export const deleteAgendamentoPorCodigoAPI = async (codigo) => {
  const response = await fetch(`${API_URL}/agendamento/${codigo}`, {
    method: 'DELETE',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': getToken()
    }
  });
  const data = await response.json();
  return data;
};

export const cadastraAgendamentoAPI = async (objeto, metodo) => {
  const response = await fetch(`${API_URL}/agendamento`, {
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