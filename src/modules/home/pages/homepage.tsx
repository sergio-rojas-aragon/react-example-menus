import { Container, Row, Col, Button, Card } from "react-bootstrap";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function HomePage() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="p-4 text-center">
            <h1 className="mb-4">Bienvenido</h1>
            <p>Este es el inicio del sitio. Usa el botón para iniciar sesión.</p>

            <Button variant="primary" href="/login" className="mt-3">
              <i className="fas fa-sign-in-alt me-2"></i>
              Iniciar Sesión
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
