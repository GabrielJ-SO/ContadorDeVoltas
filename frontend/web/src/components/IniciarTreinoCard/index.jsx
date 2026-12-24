import { NavLink } from 'react-router-dom';

import {millisToTime} from '../../utils/formatters.js';

import './style.css';


function IniciarTreinoCard({header, treino}) {

    if (!treino) {
        return (
           <div className='criar-treino-card'>
                <h2> Não há treinos pronto </h2>
                
                <button> <NavLink to="criar_treino">   Criar Treino   </NavLink> </button>
            </div>
        )
    }
    else if (treino.tipo === 'LivreResponse') {
        return (
            <div className='criar-treino-card'>
                <h2> {header} </h2>
                <ul>
                    <li>
                        <p> <strong> Tipo: </strong> Livre </p>
                    </li>
                    <li>
                        <p><strong> Nome: </strong> {treino.nome} </p>   
                    </li>
                </ul>

                <button id="iniciar_treino"> Iniciar </button>
            </div>
        )
    }
    else if (treino.tipo == "CorridaResponse") {
        return (
            <div className='criar-treino-card'>
                <h2> {header} </h2>
                <ul>
                    <li>
                        <p> <strong> Tipo: </strong> Corrida </p>
                    </li>
                    <li>
                        <p><strong> Nome: </strong> {treino.nome} </p>   
                    </li>
                    <li>
                        <p><strong> Numero de Voltas: </strong> {treino.numeroVoltas} </p>   
                    </li>
                </ul>

                <button id="iniciar_treino"> Iniciar </button> 
            </div>
        )
    }
    else if (treino.tipo == "IntervaladoResponse") {

        const tempoDescanso = millisToTime(treino.tempoDescanso);

        return (
            <div className='criar-treino-card'>
                <h2> {header} </h2>
                <ul>
                    <li>
                        <p> <strong> Tipo: </strong> Intervalado </p>
                    </li>
                    <li>
                        <p><strong> Nome: </strong> {treino.nome} </p>   
                    </li>
                    <li>
                        <p><strong> Número de Tiros: </strong> {treino.numeroTiros} </p>   
                    </li>
                    <li>
                        <p><strong> Número de Voltas: </strong> {treino.numeroVoltas} </p>   
                    </li>
                    <li>
                        <p><strong> Tempo de Descanso </strong> {`${tempoDescanso}`} </p>   
                    </li>
                </ul>

                <button id="iniciar_treino"> Iniciar </button>
            </div>
        )
    }
}


export default IniciarTreinoCard;