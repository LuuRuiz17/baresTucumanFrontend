import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function BarraDeNavegacion() {
  return (
    <Navbar className="py-2">
        <Nav className="mx-5">
          <img
            src="./src/img/logo.png"
            alt="Bares Tucumán"
            height="55"
          />
          <h2 className="my-auto ms-3 pt-2">Bares Tucumán</h2>
        </Nav>
    </Navbar>
  );
}

export default BarraDeNavegacion;
