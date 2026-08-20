function InfoContacto() {
  return (
    <section className="contenedor-info">
        <div className="info-texto">
            <div className="orden-sub">
                <img src="src/img/COlogo2.png" alt="logo2" />
                <h2 className="subtitulo">Información de contacto</h2>
            </div>
            <p className="descripcion-contacto">
                Eco Explora impulsa un turismo responsable mediante la difusión de destinos y comunidades poco conocidas. Para más información puedes visitar la siguiente entidad.
            </p>
            <article className="orden-horizontal">
                <div>
                    <h3>Dirección</h3>
                    <p>C. 1050, San Isidro 15036<br />Lima, Perú</p>
                </div>
                <div>
                    <h3>Teléfono</h3>
                    <p>+51 912 345 678</p>
                </div>
                <div >
                    <h3>Correo electrónico</h3>
                    <p className="texto-verde">turismoods@gmail.com</p>
                </div>
                <div>
                    <h3>Horario de atención</h3>
                    <p>Lunes a Viernes 9:00 AM - 6:00 PM</p>
                </div>
            </article>
        </div>
        <div className="mapa-contenedor">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241228.3408127121!2d-77.35063490546872!3d-12.093867300000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c90037bc89a3%3A0x20856be603ec3f83!2sMinisterio%20del%20Ambiente!5e1!3m2!1ses-419!2spe!4v1786247409456!5m2!1ses-419!2spe"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin">
            </iframe>
        </div>
    </section>
    )
}
export default InfoContacto