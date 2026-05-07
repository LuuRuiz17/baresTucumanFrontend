import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="footer text-light p-4">
      <Container>
        <Row>
          {/* Columna 1: título + logo */}
          <Col xs={12} md={4} className="mb-4 mb-md-0">
            <h2 className="py-2 text-center">Bares Tucumán</h2>
            <div className="text-center">
              <img
                src="./src/img/logo.png"
                alt="Bares Tucumán"
                width={80}
                height={80}
                className="mx-auto"
              />
            </div>
          </Col>

          {/* Columna 2: contacto */}
          <Col xs={12} md={4} className="mb-4 mb-md-0">
            <div className="w-75 mx-auto text-center text-md-start">
              <h5 className="mb-3">Información de Contacto</h5>
              <p className="mb-1"><strong>Email:</strong> lucianaruiz.934@gmail.com</p>
              <p className="mb-1"><strong>Teléfono:</strong> +54 381 633 8583</p>
              <p className="mb-1">
                GitHub:{" "}
                <a href="https://github.com/LuuRuiz17" className="text-light">
                  https://github.com/LuuRuiz17
                </a>
              </p>
            </div>
          </Col>

          {/* Columna 3: ubicación + logos */}
          <Col xs={12} md={4}>
            <div className="w-75 mx-auto text-center text-md-start">
              <h5>Ubicación</h5>
              <p>San Miguel de Tucumán - Tucumán</p>
              <div className="d-flex justify-content-center justify-content-md-start">
                <i className="bi bi-instagram fs-3 me-3"></i>
                <i className="bi bi-facebook fs-3 me-3"></i>
                <i className="bi bi-whatsapp fs-3 me-3"></i>
                <i className="bi bi-discord fs-3"></i>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
