import React from 'react'

const Javascripts = () => {
    let name="hariprasath"
    let login=false
    //const data=<h1>Hello World</h1>
  return (
    <div>
        {name}
        {login && <p>Hello World</p>}
    </div>
  )
}

export default Javascripts
