import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Sidebar from "./components/Sidebar";

import { loadAtleta } from './utils/load.js'


export default function Layout() {
  const navigate = useNavigate()

  const atleta = loadAtleta();

  useEffect(() => {
    if (!atleta) navigate("/login");
  }, []);

  if (!atleta) return null;


  return (
    <>
       <Sidebar nome={atleta.nome} descricao='Atleta'>
          <Outlet />
       </Sidebar>
    </>
  );
}