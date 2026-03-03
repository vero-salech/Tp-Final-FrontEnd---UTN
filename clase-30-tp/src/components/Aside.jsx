import { useContext, useState } from "react"
import { ChatContext } from "../context/ChatContext.jsx"

const Aside = () => {
  const [search, setSearch] = useState("")
  const { users, handleSelectedUserId } = useContext(ChatContext)

  const handleChange = (event) => {
    setSearch(event.target.value)
  }

  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`
    return fullName.toLowerCase().includes(search.toLowerCase())
  })

  const getLastMessageText = (user) => {
    if (!user.messages || user.messages.length === 0) return "Sin mensajes"
    return user.messages[user.messages.length - 1].text
  }

  return (
  <aside>
    <div className="aside-header">
      <h1>Chat UTN</h1>
      <input
        className="search"
        type="search"
        placeholder="Buscar contactos..."
        onChange={handleChange}
        value={search}
      />
    </div>

      {filteredUsers.length === 0 && (
        <p className="not-found-text">No se encontraron contactos</p>
      )}

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id} onClick={() => handleSelectedUserId(user.id)}>
            <img src={user.image} alt="" />

            <div className="user-text">
              <strong>{user.firstName} {user.lastName}</strong>
              <small className="last-message">{getLastMessageText(user)}</small>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export { Aside }