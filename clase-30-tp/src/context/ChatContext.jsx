import { createContext, useState } from "react"
import { users as mockUsers } from "../services/mockApi"

const ChatContext = createContext()

const ChatProvider = ({ children }) => {
  // ✅ users ahora persiste en localStorage
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || mockUsers
  )

  const [selectedUserId, setSelectedUserId] = useState(null)

  const [loggedUser, setLoggedUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  )

  const handleUser = (user) => {
    setLoggedUser(user)
    localStorage.setItem("user", JSON.stringify(user))
  }

  const handleSelectedUserId = (id) => {
    setSelectedUserId(id)
  }

  const login = (userData) => {
    const foundUser = users.find((user) => user.email === userData.email)

    if (!foundUser) return false

    if (foundUser.password === userData.password) {
      handleUser(foundUser) // ✅ queda logueado
      return true
    }

    return false
  }

  const register = (userData) => {
    const exists = users.find((user) => user.email === userData.email)
    if (exists) return false

    const newUser = {
      id: users.length + 1,
      firstName: userData.name,
      lastName: "",
      email: userData.email,
      password: userData.password,
      address: { country: "Argentina" },
      image: "https://i.pravatar.cc/150?img=10",
      messages: [],
    }

    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers)) // ✅ persiste usuarios

    handleUser(newUser) // ✅ queda logueado automáticamente
    return true
  }

  const logout = () => {
    localStorage.removeItem("user")
    setLoggedUser(null) // ✅ limpia estado
  }

  const handleMessages = (newMessage) => {
    setUsers((prevValue) => {
      const updatedUsers = prevValue.map((user) =>
        user.id === selectedUserId
          ? { ...user, messages: [...user.messages, newMessage] }
          : user
      )

      localStorage.setItem("users", JSON.stringify(updatedUsers)) // ✅ persiste mensajes
      return updatedUsers
    })
  }

  const selectedUser = users.find((user) => user.id === selectedUserId)

  return (
    <ChatContext.Provider
      value={{
        users,
        handleSelectedUserId,
        login,
        register,
        logout,
        handleUser,
        loggedUser,
        handleMessages,
        selectedUser,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export { ChatContext, ChatProvider }