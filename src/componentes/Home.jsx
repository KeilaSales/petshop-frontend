import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getUsuario } from '../seguranca/Autenticacao';

function Home() {
  const usuario = getUsuario();

  return (
    <Container className="mt-4">
      <Card className="text-center border-0 bg-light p-5 shadow-sm mb-4">
        <Card.Body>
          <h1 className="display-5 fw-bold text-primary mb-3">
            🐾 Sistema para PetShop
          </h1>
          <p className="fs-5 text-secondary mb-4">
            Plataforma interna de gerenciamento operacional de tutores, pets e agendamentos de serviços veterinários e estéticos.
          </p>

          {usuario ? (
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Button as={Link} to="/tutores" variant="primary" size="lg">
                👥 Gerenciar Tutores
              </Button>
              <Button as={Link} to="/pets" variant="primary" size="lg">
                🐶 Gerenciar Pets
              </Button>
              <Button as={Link} to="/agendamentos" variant="primary" size="lg">
                📅 Gerenciar Agendamentos
              </Button>
            </div>
          ) : (
            <Button as={Link} to="/login" variant="primary" size="lg" className="px-4 fw-bold">
              🔒 Acessar Painel Restrito
            </Button>
          )}
        </Card.Body>
      </Card>

      <Row className="text-center">
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3 mb-3">
            <Card.Body>
              <h5 className="fw-bold text-primary">Controle de Tutores</h5>
              <p className="text-muted small mb-0">
                Cadastro completo de clientes com validação de contatos e histórico.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3 mb-3">
            <Card.Body>
              <h5 className="fw-bold text-primary">Prontuário de Pets</h5>
              <p className="text-muted small mb-0">
                Registro de animais por espécie, raça e vínculo direto com o tutor.
              </p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="border-0 shadow-sm p-3 mb-3">
            <Card.Body>
              <h5 className="fw-bold text-primary">Agenda de Serviços</h5>
              <p className="text-muted small mb-0">
                Organização de banhos, tosas e consultas com controle de horários.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;