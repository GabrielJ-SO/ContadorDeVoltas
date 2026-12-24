
import { useEffect, useState } from 'react';

import api from '../../services/api';
import { getAtletaId } from '../../services/authStorage';
import TreinoCard from '../../components/TreinoCard';

import './style.css';



function Treinos() {

    const [paginacao, setPaginacao] = useState([0, 10]);
    const [treinos, setTreinos] = useState([]);

    async function getTreinos() {
        try {
            const treinos = await api.get(`/atleta/${getAtletaId()}/treinos/${paginacao[0]}/${paginacao[1]}`);
            return treinos.data;
        }
        catch(error) {
            console.log(error.message);
        }
    }

    useEffect(() => {
        async function carregar() {
            const dados = await getTreinos();
            setTreinos(dados);
        }
        carregar();
    }, []);

    console.log(treinos);


    if (!treinos) {
        return (
            <>
                <header id="treinos_header">
                    <h1> Treinos </h1>
                </header>

                <h1> Nenhum Treino Encontrado</h1>
                
            </>
        )
    }
    else {
        return (
            <>  
                <header id="treinos_header">
                    <h1> Treinos </h1>
                </header>
                <div className="container-treinos">
                    {treinos.map((treino) => <TreinoCard key={treino.id} treino={treino}></TreinoCard> )}
                </div>
            </>
        )
    }

}

export default Treinos;