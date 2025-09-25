function Card(contenido) {
  return (
 <section className='py-5'>
    <div className='container'>
         <div className='row'>
            {/**Tarjetas */}
            <div className='col-md-4 mb-4'>
                 <div className='card h-100'>
                    <div className='card-body text-center'>
                        <div className='fs-1'>🎮</div>
                        <h5>{contenido.tituloCard}</h5>
                        <p>{contenido.parrafoCard}</p>
                    </div>
                </div>
            </div>

            <div className='col-md-4 mb-4'>
                 <div className='card h-100'>
                    <div className='card-body text-center'>
                        <div className='fs-1'>🎮</div>
                        <h5>React</h5>
                        <p>Componentes reutilizables</p>
                    </div>
                </div>
            </div>

            <div className='col-md-4 mb-4'>
                 <div className='card h-100'>
                    <div className='card-body text-center'>
                        <div className='fs-1'>🎮</div>
                        <h5>React</h5>
                        <p>Componentes reutilizables</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
  )
}

export default Card
