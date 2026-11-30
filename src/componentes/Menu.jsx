import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { getUsuario, logout } from '../seguranca/Autenticacao';

function Menu() {
  const navigate = useNavigate();
  const usuario = getUsuario();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
            🐾 Sistema para PetShop
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              {usuario && (
                <>
                  <Nav.Link as={Link} to="/tutores">Tutores</Nav.Link>
                  <Nav.Link as={Link} to="/pets">Pets</Nav.Link>
                  <Nav.Link as={Link} to="/agendamentos">Agendamentos</Nav.Link>
                  <Nav.Link as={Link} to="/meus-dados">Meus Dados</Nav.Link>
                </>
              )}
              <Nav.Link as={Link} to="/sobre">Sobre</Nav.Link>

              {usuario ? (
                <>
                  <span className="text-light small ms-3 me-2">
                    Olá, <strong>{usuario.nome}</strong> ({usuario.tipo === 'A' ? 'Admin' : 'Usuário'})
                  </span>
                  <Button variant="outline-light" size="sm" className="fw-bold" onClick={handleLogout}>
                    Sair
                  </Button>
                </>
              ) : (
                <Button as={Link} to="/login" variant="light" size="sm" className="ms-2 text-primary fw-bold">
                  🔒 Login / Criar Conta
                </Button>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="mt-4 mb-5">
        <Outlet />
      </Container>
    </>
  );
}

export default Menu;