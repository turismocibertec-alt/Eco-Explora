function Departamentos({
  departamentoSeleccionado,
  onVolver
}) {
  const departamento = departamentoSeleccionado;
  if (!departamento) {
    return null;
  }
  return (
    <main className="blog-departamento__peru">
      <button
        type="button"
        className="btn-volver"
        onClick={onVolver}
      >
        ← Volver
      </button>
      <section className="blog-informacion__peru">
        <h1>
          {departamento.nombre}
        </h1>
        <div className="blog-texto-departamento">
          {departamento.descripcion && (
            <p>
              {departamento.descripcion}
            </p>
          )}
          {departamento.informacion?.map(
            (texto, index) => (
              <p key={index}>
                {texto}
              </p>
            )
          )}
        </div>
        {departamento.imagen && (
          <img
            src={departamento.imagen}
            alt={departamento.nombre}
          />
        )}
      </section>
      <section className="blog-cultura-leyenda">
        <article className="blog-cultura-leyenda__card">
          <h2>
            {departamento.cultura?.titulo}
          </h2>
          {departamento.cultura?.imagen && (
            <img
              src={departamento.cultura.imagen}
              alt={departamento.cultura.titulo}
            />
          )}
          <div className="blog-cultura-leyenda__texto">

            {departamento.cultura?.texto?.map(
              (texto, index) => (
                <p key={index}>
                  {texto}
                </p>
              )
            )}
          </div>
        </article>
        <article className="blog-cultura-leyenda__card">
          <h2>
            {departamento.leyenda?.titulo}
          </h2>
          {departamento.leyenda?.imagen && (
            <img
              src={departamento.leyenda.imagen}
              alt={departamento.leyenda.titulo}
            />
          )}
          <div className="blog-cultura-leyenda__texto">

            {departamento.leyenda?.texto?.map(
              (texto, index) => (
                <p key={index}>
                  {texto}
                </p>
              )
            )}
          </div>
        </article>
      </section>
      <section className="blog-informacion__gastronomia">
        <h2>
          {departamento.gastronomia?.titulo}
        </h2>
        <div className="blog-gastronomia">
          {departamento.gastronomia?.imagen && (
            <img
              src={departamento.gastronomia.imagen}
              alt={departamento.gastronomia.titulo}
            />
          )}
          <div>
            {departamento.gastronomia?.texto?.map(
              (texto, index) => (
                <p key={index}>
                  {texto}
                </p>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Departamentos