import React from 'react'

const Javascript = () => {
    let name="Nithya"
    let login=false
    
  return (
    <div>
      {name}
      {login && <p>Helo world</p>}
    </div>
  )
}

export default Javascript