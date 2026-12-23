import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Products from './components/Products'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Services from './components/Services'
import Signup from './components/Signup'
import Login from './components/Login'
import ProductDetail from './components/ProductDetail'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Layout />} />
          <Route path='/gallery' element={<Layout><Gallery /></Layout>} />
          <Route path='/products' element={<Layout><Products /></Layout>} />
          <Route path='/product/:id' element={<Layout><ProductDetail /></Layout>} />
          <Route path='/services' element={<Layout><Services /></Layout>} />
          <Route path='/about' element={<Layout><About /></Layout>} />
          <Route path='/contact' element={<Layout><Contact /></Layout>} />
          <Route path='/register' element={<Layout><Signup /></Layout>} />
          <Route path='/login' element={<Layout><Login /></Layout>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
