import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert, Modal } from "react-bootstrap";
import { loginAPI, cadastrarUsuarioAPI } from "../servicos/UsuarioServico";
import { gravaAutenticacao } from "../seguranca/Autenticacao";

function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    // Estados para o modal de cadastro público
    const [exibirCadastro, setExibirCadastro] = useState(false);
    const [novoUsuario, setNovoUsuario] = useState({
        nome: "", email: "", telefone: "", senha: "", tipo: "U"
    });

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setErro("");
        try {
            const retorno = await loginAPI({ email, senha });
            if (retorno.auth) {
                gravaAutenticacao(retorno);
                navigate("/tutores");
            } else {
                setErro(retorno.message || "E-mail ou senha inválidos.");
            }
        } catch (err) {
            setErro("Erro ao conectar com o servidor.");
        }
    };

    const handleCadastrar = async (e) => {
        e.preventDefault();
        setErro("");
        setSucesso("");
        try {
            const retorno = await cadastrarUsuarioAPI(novoUsuario);
            if (retorno.status === "success") {
                setSucesso("Conta criada com sucesso! Faça login para entrar.");
                setExibirCadastro(false);
                setEmail(novoUsuario.email);
                setNovoUsuario({ nome: "", email: "", telefone: "", senha: "", tipo: "U" });
            } else {
                alert(retorno.message || "Erro ao cadastrar usuário.");
            }
        } catch (err) {
            alert("Erro ao conectar com a API.");
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center mt-5">
            <Card style={{ width: "400px" }} className="shadow p-4">
                <h3 className="text-center mb-3">Acesso ao Sistema</h3>
                {erro && <Alert variant="danger">{erro}</Alert>}
                {sucesso && <Alert variant="success">{sucesso}</Alert>}

                <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                        <Form.Label>E-mail</Form.Label>
                        <Form.Control
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Senha</Form.Label>
                        <Form.Control
                            type="password"
                            required
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="******"
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100 mb-2">
                        Entrar
                    </Button>
                    <Button
                        variant="outline-secondary"
                        type="button"
                        className="w-100"
                        onClick={() => setExibirCadastro(true)}
                    >
                        Criar Nova Conta
                    </Button>
                </Form>
            </Card>

            {/* Modal de Cadastro Público de Usuário */}
            <Modal show={exibirCadastro} onHide={() => setExibirCadastro(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Cadastrar Novo Usuário</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleCadastrar}>
                    <Modal.Body>
                        <Form.Group className="mb-2">
                            <Form.Label>Nome Completo</Form.Label>
                            <Form.Control
                                type="text"
                                required
                                maxLength={50}
                                value={novoUsuario.nome}
                                onChange={(e) => setNovoUsuario({ ...novoUsuario, nome: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Label>E-mail</Form.Label>
                            <Form.Control
                                type="email"
                                required
                                maxLength={50}
                                value={novoUsuario.email}
                                onChange={(e) => setNovoUsuario({ ...novoUsuario, email: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Label>Telefone</Form.Label>
                            <Form.Control
                                type="text"
                                required
                                maxLength={14}
                                placeholder="(54)99999-9999"
                                value={novoUsuario.telefone}
                                onChange={(e) => setNovoUsuario({ ...novoUsuario, telefone: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Label>Senha</Form.Label>
                            <Form.Control
                                type="password"
                                required
                                maxLength={20}
                                value={novoUsuario.senha}
                                onChange={(e) => setNovoUsuario({ ...novoUsuario, senha: e.target.value })}
                            />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Label>Perfil</Form.Label>
                            <Form.Select
                                value={novoUsuario.tipo}
                                onChange={(e) => setNovoUsuario({ ...novoUsuario, tipo: e.target.value })}
                            >
                                <option value="U">Usuário Comum (Sem permissão de exclusão)</option>
                                <option value="A">Administrador (Acesso total)</option>
                            </Form.Select>
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setExibirCadastro(false)}>Cancelar</Button>
                        <Button variant="success" type="submit">Cadastrar</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
    );
}

export default Login;