import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await axios.get('http://localhost:1300/products')
      const selectedProduct = response.data.find((e) => e.id == id)
      setProduct(selectedProduct)
    }

    fetchProduct()
  }, [id])

  if (!product) {
    return <h2 className="text-center mt-5">Loading product...</h2>
  }

  return (
    <div className="container mt-5">
      <div className="row shadow p-4">
        <div className="col-md-3">
          <img src={product.image} alt={product.title} className="img-fluid" style={{ height: '300px', objectFit: 'contain' }} />
        </div>

        <div className="col-md-9">
          <h2>{product.title}</h2>
          <h4 className="text-success">${product.price}</h4>
          <p>{product.description}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <button className="btn btn-dark px-5">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail