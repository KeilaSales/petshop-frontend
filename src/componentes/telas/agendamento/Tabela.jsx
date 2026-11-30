import { useContext } from "react";
import AgendamentoContext from "./AgendamentoContext";
import Table from 'react-bootstrap/Table';
import { Button } from 'react-bootstrap';
import { getUsuario } from "../../../seguranca/Autenticacao";
import { Button, Alert } from 'react-bootstrap';

function Tabela() {
  const { listaObjetos, remover, novoObjeto, editarObjeto, alerta } = useContext(AgendamentoContext);
  const usuario = getUsuario();

  return (
    <div style={{ padding: '20px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary">Gerenciamento de Agendamentos</h2>
        <Button variant="success" onClick={() => novoObjeto && novoObjeto()}>
          <i className="bi bi-plus-circle me-1"></i> Novo Cadastro
        </Button>
      </div>

      {alerta.message && (
        <Alert variant={alerta.status === "error" ? "danger" : "success"} className="mt-3">
          {alerta.message}
        </Alert>
      )}

      {listaObjetos.length === 0 && <h4>Nenhum agendamento encontrado</h4>}
      {listaObjetos.length > 0 && (
        <Table striped bordered hover responsive className="mt-3">
          <thead>
            <tr>
              <th style={{ textAlign: 'center' }}>Ações</th>
              <th>Código</th>
              <th>Serviço</th>
              <th>Data</th>
              <th>Valor (R$)</th>
              <th>Pet</th>
            </tr>
          </thead>
          <tbody>
            {listaObjetos.map((objeto) => (
              <tr key={objeto.codigo}>
                <td align="center">
                  <Button variant="warning" size="sm" className="me-2" onClick={() => editarObjeto(objeto)}>
                    Editar
                  </Button>
                  {usuario?.tipo === "A" && (
                    <Button variant="danger" size="sm" onClick={() => remover(objeto.codigo)}>
                      Excluir
                    </Button>
                  )}
                </td>
                <td>{objeto.codigo}</td>
                <td>{objeto.servico}</td>
                <td>{objeto.data_agendamento
                    ? objeto.data_agendamento.substring(0, 10).split("-").reverse().join("/")
                    : "" }
                </td>
                <td>{objeto.valor}</td>
                <td>{objeto.pet_nome}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default Tabela;