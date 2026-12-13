import { Routes, Route, useNavigate } from "react-router-dom";

import { useEffect } from 'react';

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Home from './pages/Home'

function App() {
  const navigate = useNavigate()

  function atletaLogado() {
    const sessaoAtiva = JSON.parse(sessionStorage.getItem('atleta'));

    if (sessaoAtiva == null) {
      const conectado = JSON.parse(localStorage.getItem('save'));

      if (conectado == null) {
        navigate("/login");
      } 
      else if (conectado.manterConectado == true){ 
        sessionStorage.setItem('atleta', JSON.stringify(conectado));
      }
      else {
        navigate("/login"); 
      }
  }
}
  useEffect(() => {
    atletaLogado();
  }, []);

  return (
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

      </Routes>
  )
}

export default App
