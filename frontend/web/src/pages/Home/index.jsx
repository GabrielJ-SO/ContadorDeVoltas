import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import Sidebar from '../../components/Sidebar'

import './style.css'

function carregarAtleta() {
    const sessaoAtiva = JSON.parse(sessionStorage.getItem('atleta'));

    if (sessaoAtiva) return sessaoAtiva;

    const sessaoSalva = JSON.parse(localStorage.getItem('save'));

    if (sessaoSalva?.manterConectado === true) {
        sessionStorage.setItem('atleta', JSON.stringify(sessaoSalva));
        return sessaoSalva;
    }

    return null;
}

function Home() {
    const navigate = useNavigate()

    const atleta = carregarAtleta();

    useEffect(() => {
        if (!atleta) navigate("/login");
    }, []);

    if (!atleta) return null;

    return (
        <>
            <Sidebar nome={atleta.nome} descricao={'Atleta'}> </Sidebar>       
        </>
    )
    
}

export default Home;