import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const [firstname, setFirstname] = useState("")
  const [lastname, setLastname] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmpassword, setConfirmPassword] = useState("")
  const [registernumber, setRegisterNumber] = useState("")
  const [phonenumber, setPhoneNumber] = useState("")
  const [address, setAddress] = useState("")
  const [Message, setMessage] = useState("")

  const api = process.env.REACT_APP_URL

  console.log(api)

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { firstname, lastname, email, password, confirmpassword, registernumber, phonenumber, address }
    console.log(data)
    axios.post(`${api}register/`, data)
      .then((response) => { setMessage(response.data.Message); })
      .catch((error) => { setMessage(error.Message); })
  }

  const handlelogin = () => {
    navigate('/login')
  }

  return (
    <div>
      <center>
        <h1>WELCOME TO REGISTER PAGE </h1>

        <form onSubmit={handleSubmit}>

          <label htmlFor='firstaname'>First name : </label>
          <input
            type='text'
            placeholder='Enter your firstname'
            id='firstname'
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
          />
          <br />

          <label htmlFor='lastname'>Last name : </label>
          <input
            type='text'
            placeholder='Enter your lastname'
            id='lastname'
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            required
          />
          <br />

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

          <label htmlFor='confirmpassword'>Confirm Password : </label>
          <input
            type='password'
            placeholder='Re-enter your password'
            id='confirmpassword'
            value={confirmpassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <br />

          <label htmlFor='registernumber'>Register Number : </label>
          <input
            type='text'
            placeholder='Enter your register number'
            id='registernumber'
            value={registernumber}
            onChange={(e) => setRegisterNumber(e.target.value)}
            required
          />
          <br />

          <label htmlFor='phonenumber'>Phone Number : </label>
          <input
            type='text'
            placeholder='Enter your phone number'
            id='phonenumber'
            value={phonenumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
          <br />

          <label htmlFor='address'>Address : </label>
          <input
            type='text'
            placeholder='Enter your address'
            id='address'
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <br />

          <button type='submit'>Register</button>
          {Message && <p>{Message}</p>}
        </form>

        <button onClick={handlelogin}>Login</button>
      </center>
    </div>
  )
}

export default Register
