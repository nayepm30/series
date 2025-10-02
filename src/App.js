import React, { useState } from 'react';
import './App.css';


function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-header">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Nayeflix
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#inicio">
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#series">
                Series
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#categorias">
                Categorías
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}


function Hero() {
  return (
    <section className="hero" id="inicio">
      <h1>Estas son las mejores series</h1>
    </section>
  );
}


function SerieCard({ nombre, categoria, img, onEliminar }) {
  return (
    <div className="col-md-3 col-sm-6">
      <div className="card text-center m-3 shadow-sm">
        <img
          src={img}
          className="card-img-top p-3"
          alt={nombre}
          style={{ height: "160px", objectFit: "contain" }}
        />
        <div className="card-body">
          <h5 className="card-title">{nombre}</h5>
          <p className="card-text text-muted">{categoria}</p>
          <button className="btn btn-danger btn-sm" onClick={onEliminar}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}


function Footer() {
  return (
    <footer className="bg-dark text-white text-center p-3">
      <p className="mb-0">Desarrollado por Naye</p>
    </footer>
  );
}


const contarSeries = (lista) => lista.length;
const formatearNombre = (nombre) => nombre.toUpperCase();


function App() {
  const [series, setSeries] = useState([
    { nombre: "Black Mirror", categoria: "Ciencia ficción", img: "/img/black.jpg" },
  ]);

  const [nuevaSerie, setNuevaSerie] = useState("");
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [nuevaImg, setNuevaImg] = useState(null);

  const agregarSerie = async () => {
    try {
      if (nuevaSerie.trim() === "" || nuevaCategoria.trim() === "") {
        throw new Error("Faltan datos");
      }

      await new Promise(resolve => setTimeout(resolve, 2000));

      setSeries([
        ...series,
        {
          nombre: nuevaSerie,
          categoria: nuevaCategoria,
          img: nuevaImg ? URL.createObjectURL(nuevaImg) : "/img/default.png",
        },
      ]);

      setNuevaSerie("");
      setNuevaCategoria("");
      setNuevaImg(null);

      if (document.getElementById("fileInput")) {
        document.getElementById("fileInput").value = "";
      }

      console.log("Serie agregada");
    } catch (error) {
      console.error(error.message);
    }
  };

  const eliminarSerie = (index) => {
    setSeries(series.filter((_, i) => i !== index));
  };

  const total = contarSeries(series);

  return (
    <div className="App">
      <Header />
      <Hero />

      <div className="container my-5" id="series">
        <h2 className="text-center mb-4">Series</h2>
        <p className="text-center text-muted">
          Total: {total}
        </p>

        <div className="row mb-4">
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Nombre de la serie"
              className="form-control"
              value={nuevaSerie}
              onChange={(e) => setNuevaSerie(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="text"
              placeholder="Categoría"
              className="form-control"
              value={nuevaCategoria}
              onChange={(e) => setNuevaCategoria(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              type="file"
              id="fileInput"
              className="form-control"
              accept="image/*"
              onChange={(e) => setNuevaImg(e.target.files[0])}
            />
          </div>
          <div className="col-md-3">
            <button className="btn btn-success w-100" onClick={agregarSerie}>
              Agregar nueva serie
            </button>
          </div>
        </div>

        <div className="row justify-content-center">
          {series.map((serie, i) => (
            <SerieCard
              key={i}
              nombre={formatearNombre(serie.nombre)}
              categoria={serie.categoria}
              img={serie.img}
              onEliminar={() => eliminarSerie(i)}
            />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
