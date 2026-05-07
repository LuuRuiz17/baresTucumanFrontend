import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import "../src/styles.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar className="navbar bg-danger"></Navbar>
      <main className="contenido">
        
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
