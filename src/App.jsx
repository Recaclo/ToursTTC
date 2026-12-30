import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AyudaWhatsApp from "./components/AyudaWhatsApp"
import Inicio from "./pages/Inicio"
import Nosotros from "./pages/Nosotros"
import Servicios from "./pages/Servicios"
import Destinos from "./pages/Destinos"
import Cotizacion from "./pages/Cotizacion"
import Contacto from "./pages/Contacto"

import './App.css'

function App() {
  // Al cambiar de página, empieza desde arriba
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Navbar />

      <main className="content">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path='/servicios' element={<Servicios/>}/>
          <Route path="/destinos" element={<Destinos />} />
          <Route path="/cotizar" element={<Cotizacion />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Inicio />} />
        </Routes>       
        
      </main>

      <Footer />
      {/* En Cotizar no hace falta: ahí ya está el formulario */}
      {pathname !== '/cotizar' && <AyudaWhatsApp key={pathname} />}
      </>
  )
}

export default App
