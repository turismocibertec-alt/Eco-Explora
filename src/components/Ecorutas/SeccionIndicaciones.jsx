function SeccionIndicaciones({ id = "indicaciones", titulo, indicaciones = [] }) {
  if (!indicaciones.length) return null

  return (
    <section className="indicaciones" id={id}>
      <h2>{titulo}</h2>

      <div className="lista-indicaciones">
        {indicaciones.map((item, index) => (
          <article className="item" key={item.id || index}>
            <img src={item.icono} alt={item.alt || ""} aria-hidden={!item.alt} />
            <div>
              <h4>{item.titulo}</h4>
              <p>{item.descripcion}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SeccionIndicaciones