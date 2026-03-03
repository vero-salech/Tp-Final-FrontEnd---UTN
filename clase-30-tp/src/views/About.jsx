import { Link } from "react-router-dom"

const About = () => {
  return (
    <section>
      <h2 className="title-login">Acerca del proyecto</h2>

      <div style={{
        maxWidth: "600px",
        margin: "20px auto",
        background: "#f5f5f5",
        padding: "20px",
        borderRadius: "8px"
      }}>
        <p>
          Este proyecto es un clon simplificado de WhatsApp Web,
          desarrollado como trabajo final del curso de Desarrollo Web Frontend.
        </p>

        <h3 style={{ marginTop: "15px" }}>Funcionalidades</h3>
        <ul>
          <li>Login y registro de usuarios</li>
          <li>Persistencia con Context y localStorage</li>
          <li>Listado de contactos</li>
          <li>Envío de mensajes por chat</li>
        </ul>

        <h3 style={{ marginTop: "15px" }}>Tecnologías utilizadas</h3>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>Context API</li>
          <li>CSS</li>
        </ul>

        <div style={{ marginTop: "20px" }}>
          <Link to="/login">Volver</Link>
        </div>
      </div>
    </section>
  )
}

export { About }