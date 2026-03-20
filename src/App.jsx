import React from 'react'

const App = () => {
  const getProducts = ()=>{
    const URL = "https://node-app-oskw.onrender.com/products"
      // const URL = "http://localhost:3000/products"
    fetch(URL)
    .then(res=>res.json())
    .then(data=>console.log(data))
    .catch(err=>console.log(err))
  }
  return (

    <div>
      <h3>Products</h3>
      <button onClick={getProducts}>Click me</button>
      </div>
  )
}

export default App