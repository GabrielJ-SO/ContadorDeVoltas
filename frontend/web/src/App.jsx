import { Routes, Route, useNavigate } from "react-router-dom";

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Home from './pages/Home'

function App() {

  return (
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

      </Routes>
  )
}

export default App
