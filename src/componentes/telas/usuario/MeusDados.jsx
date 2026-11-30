import { useEffect, useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { getMeuUsuarioAPI, updateMeuUsuarioAPI } from "../../../servicos/UsuarioServico";

function MeusDados() {
    const [usuario, setUsuario] = useState({ email: "", nome: "", telefone: "", senha: "", tipo: "" });
    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState("");

    useEffect(() => {
        const carregarDados = async () => {
            const dados = await getMeuUsuarioAPI();
            if (dados && dados.email) {
                setUsuario(dados);
            }
        };
        carregarDados();
    }, []);

    const handleSalvar = async (e) => {
        e.preventDefault();
        setMensagem("");
        setErro("");
        const retorno = await updateMeuUsuarioAPI(usuario);
        if (retorno.status === "success") {
            setMensagem(retorno.message);
        } else {
            setErro(retorno.message || "Erro ao atualizar dados.");
        }
    };

    const handleTelefoneChange = (e) => {
        let value = e.target.value.replace(/\D/g, "");
         if (value.length > 11) value = value.slice(0, 11);

        if (value.length > 6) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        } else if (value.length > 2) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length > 0) {
            value = `(${value}`;
        }

        setUsuario({ ...usuario, telefone: value });
    };

    return (
        <Container className="mt-4 d-flex justify-content-center">
            <Card style={{ width: "500px" }} className="shadow p-4">
                <h4 className="mb-3">Meus Dados Cadastrais</h4>
                {mensagem && <Alert variant="success">{mensagem}</Alert>}
                {erro && <Alert variant="danger">{erro}</Alert>}

                <Form onSubmit={handleSalvar}>
                    <Form.Group className="mb-3">
                        <Form.Label>E-mail (Identificador - Não alterável)</Form.Label>
                        <Form.Control type="email" value={usuario.email} readOnly disabled />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Tipo de Conta</Form.Label>
                        <Form.Control
                            type="text"
                            value={usuario.tipo === "A" ? "Administrador" : "Usuário Comum"}
                            readOnly
                            disabled
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Nome</Form.Label>
                        <Form.Control
                            type="text"
                            required
                            maxLength={50}
                            value={usuario.nome}
                            onChange={(e) => setUsuario({ ...usuario, nome: e.target.value })}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Telefone</Form.Label>
                        <Form.Control
                            type="text"
                            required
                            maxLength={15}
                            minLength={14}
                            value={usuario.telefone || ""}
                            onChange={handleTelefoneChange}
                            placeholder="(54) 99999-9999"
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Senha</Form.Label>
                        <Form.Control
                            type="password"
                            required
                            maxLength={20}
                            value={usuario.senha}
                            onChange={(e) => setUsuario({ ...usuario, senha: e.target.value })}
                        />
                    </Form.Group>
                    <Button variant="primary" type="submit" className="w-100">
                        Salvar Alterações
                    </Button>
                </Form>
            </Card>
        </Container>
    );
}

export default MeusDados;