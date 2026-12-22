
import { useState, useEffect } from 'react';

import api from '../../services/api.js';
import { getAtletaId } from '../../services/authStorage.js';
import IniciarTreinoCard from '../../components/IniciarTreinoCard';

import './style.css'

async function buscarUltimoTreinoCriado() {
    try {
        const treino = await api.get(`/atleta/${getAtletaId()}/treino/ultimo_criado`);
        return treino.data;
    }
    catch (error) {
        console.log(error.message);
    }
}  

function Home() { 

    const [treino, setTreino] = useState(null);

    useEffect(() => {
        async function carregar() {
            const dados = await buscarUltimoTreinoCriado();
            setTreino(dados);
        }
        carregar();
    }, []);


    return (
        <>
            <header id="home_header">
                <h1> Home </h1>
            </header>

            <div className="container-home">
               <IniciarTreinoCard treino={treino} header={"Treino pronto para ser iniciado"}> </IniciarTreinoCard>
            </div>
        </>
    )
    
}

export default Home;