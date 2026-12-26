import { Routes, Route } from "react-router-dom";

import Layout from "./Layout";
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Home from './pages/Home'
import CriarTreino from "./pages/CriarTreino";
import Treinos from "./pages/Treinos";
import Settings from "./pages/Settings";

function App() {

  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />

        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/criar_treino" element={<CriarTreino />} />
          <Route path="/treinos" element={<Treinos />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
  )
}

export default App
