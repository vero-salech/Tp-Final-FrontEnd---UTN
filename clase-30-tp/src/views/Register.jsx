import { useState, useContext } from "react"
import { ChatContext } from "../context/ChatContext.jsx"
import { useNavigate, Link } from "react-router-dom"

const Register = () => {
  const { register } = useContext(ChatContext)
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError(null)

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail || !password) {
      setError("Todos los campos son obligatorios")
      return
    }

    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres")
      return
    }

    const success = register({
      name: trimmedName,
      email: trimmedEmail,
      password
    })

    if (!success) {
      setError("Ese email ya está registrado")
      return
    }

    // Limpia campos (opcional pero prolijo)
    setName("")
    setEmail("")
    setPassword("")

    // 🔥 Va directo al chat y queda logueado
    navigate("/")
  }

  return (
    <section>
      <h2 className="title-login">Crear cuenta</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-form">{error}</p>}

        <button type="submit">Registrarme</button>

        <p style={{ textAlign: "center", marginTop: "10px" }}>
          ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </form>
    </section>
  )
}

export { Register }