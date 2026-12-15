import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Products from '../components/Products'
import Gallery from '../components/Gallery'

function Layout({ children }) {

  return (
    <>
      <Navbar />
      {
        !children ? <Gallery /> : children
      }
      <Footer />
    </>
  )
}

export default Layout