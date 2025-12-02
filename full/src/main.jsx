import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './header/Header.jsx'
import MPage from './MainPage/MPage.jsx'
import Footer from './footer/footer.jsx'
import Catalog from './catalog/Catalog.jsx'
import ProductPage from './ProductPage/ProductPage.jsx' 
import { BrowserRouter, Routes, Route } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/MPage' index element={<MPage/>}></Route>
        <Route path='/Catalog' element={<Catalog/>}></Route>
        <Route path='/product/:slug' element={<ProductPage/>}></Route> 
      </Routes>
      <Footer/>
    </BrowserRouter>
  </StrictMode>,
)