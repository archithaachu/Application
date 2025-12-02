import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [Message, setMessage] = useState("")
  const navigate = useNavigate()

  const api = process.env.REACT_APP_URL
  console.log(api)

  const handleSubmit = (e) => {
    e.preventDefault()

    const data = { email, password }

    axios.post(`${api}login/`, data)
      .then((response) => {
        const msg = response.data.Message
        console.log(msg)
        if (msg === "Login Successful") {
          navigate('/home', { state: { email } })
        } else {
          setMessage(msg)
        }
      })
      .catch((error) => {
        setMessage(error.response?.data?.Message || "Something went wrong")
      })
  }

  return (
    <div>
      <center>
        <h1>Login Page</h1>

        <form onSubmit={handleSubmit}>
          <label htmlFor='email'>Email : </label>
          <input
            type='email'
            placeholder='Enter your email'
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <br />

          <label htmlFor='password'>Password : </label>
          <input
            type='password'
            placeholder='Enter your password'
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br />

          <button type='submit'>Login</button>

          {Message && <p>{Message}</p>}
        </form>
      </center>
    </div>
  )
}

export default Login
