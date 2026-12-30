import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { actualizarDatosPagina } from './paginas'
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
  // Al cambiar de página, empieza desde arriba y actualiza lo que lee Google
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    actualizarDatosPagina(pathname)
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
      {/* Cuenta las visitas; se ven en el panel de Vercel */}
      <Analytics />
      </>
  )
}

export default App
