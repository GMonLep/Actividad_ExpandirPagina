import { Link } from 'react-router-dom'

function Hero(contenido) {
  return (
    <div className="p-5 text-center bg-image" style="background-image: url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3krIG-0uhDU5iqbv2Xslwf-ZxQ4BYyy-_Yg&s');
      height: 400px;">
    <div className="mask" style="background-color: rgba(0, 0, 0, 0.6);">
      <div className="d-flex justify-content-center align-items-center h-100">
        <div className="text-white">
          <h1 className="mb-3">{contenido.titulo}</h1>
          <h4 className="mb-3">{contenido.descripcion}</h4>
          <a data-mdb-ripple-init className="btn btn-outline-light btn-lg" href="#!" role="button">Presioname</a>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Hero