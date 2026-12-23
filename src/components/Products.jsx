import React, { useEffect, useState } from 'react'
// import productData from '../assets/data.json'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Products() {
  const [productData, setproductData] = useState([])
  console.log("products data are", productData)

  useEffect(() => {
    const fetchProduct = async () => {
      // const response = await axios.get('https://fakestoreapi.com/products')
      const response = await axios.get('http://localhost:1300/products')

      if (response) {
        console.log("response data is", response.data)
        setproductData(response.data)
      }
    }

    fetchProduct()
  }, [])

  return (
    <>
      {
        productData.length == 0
          ?
          <h1 style={{ height: '100vh' }} className='d-flex justify-content-center align-items-center'>No products found</h1>
          :
          <div className='d-flex justify-content-between flex-wrap gap-4'>
            {
              productData.map((e, i) =>
              (
                <div className="card shadow" style={{ width: "22rem" }} key={e.id}>
                  <img src={e.image} className="card-img-top" alt="..." />
                  <div className="card-body">
                    <h5 className="card-title">{e.title}</h5>
                    <p className="card-text">{e.description}</p>
                    <Link to={`/product/${e.id}`} className="btn btn-sm btn-dark px-5 d-block">Show Detail</Link>
                  </div>
                </div>
              )
              )
            }
          </div>
      }
    </>
  )
}

export default Products