import { useContext } from "react";
import TutorContext from "./TutorContext";
import Table from 'react-bootstrap/Table';
import { Button } from 'react-bootstrap';
import { getUsuario } from "../../../seguranca/Autenticacao";
import { Alert } from 'react-bootstrap';

function Tabela() {
  const { listaObjetos, remover, novoObjeto, editarObjeto, alerta } = useContext(TutorContext);
  const usuario = getUsuario();

  {alerta?.message && (
        <Alert variant={alerta.status === "error" ? "danger" : "success"}>
          {alerta.message}
        </Alert>
  )}

  return (
    <div style={{ padding: '20px' }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold text-primary">Gerenciamento de Tutores</h2>
        <Button variant="success" onClick={() => novoObjeto && novoObjeto()}>
          <i className="bi bi-plus-circle me-1"></i> Novo Cadastro
        </Button>
      </div>

      {listaObjetos.length === 0 && <h4>Nenhum tutor encontrado</h4>}
      {listaObjetos.length > 0 && (
        <Table striped bordered hover responsive className="mt-3">
          <thead>
            <tr>
              <th style={{ textAlign: 'center' }}>Ações</th>
              <th>Código</th>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Email</th>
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
                <td>{objeto.nome}</td>
                <td>{objeto.telefone}</td>
                <td>{objeto.email}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
}

export default Tabela;