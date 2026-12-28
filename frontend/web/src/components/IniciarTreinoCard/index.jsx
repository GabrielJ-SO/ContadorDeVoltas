import { NavLink } from 'react-router-dom';

import firmware from '../../services/firmware.js';
import {getAtletaTag} from '../../services/authStorage.js';
import {millisToTime} from '../../utils/formatters.js';

import './style.css';


function IniciarTreinoCard({header, treino}) {

    const iniciarTreino = async (e) => {
        const infos = JSON.parse(e.target.value);

        try {
            if (infos.tipo == 'livre') {
                const response = await firmware.get(`/start/freePractice?id=${infos.id}&tag=${getAtletaTag()}`);
                console.log(response);
            }
            else if (infos.tipo == 'corrida') {
                const response = await firmware.get(`/start/runningWorkout?id=${infos.id}&tag=${getAtletaTag()}&numLap=${infos.numVoltas}`);
                console.log(response);
            }
            else if (infos.tipo == 'intervalado') {
                const response = await firmware.get(`/start/intervalTraining?id=${infos.id}&tag=${getAtletaTag()}&numInt=${infos.numTiros}&numLap=${infos.numVoltas}&restTime=${infos.tmpDescanso}`);
                console.log(response);
            }
        }
        catch (error) {
            console.log(error.message);
        }
    }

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

                <button id="iniciar_treino_livre" value={`{"id": ${treino.id}, "tipo": "livre"}`} onClick={iniciarTreino}> Iniciar </button>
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

                <button id="iniciar_treino_corrida" value={`{"id": ${treino.id}, "tipo": "corrida", "numVoltas": ${treino.numeroVoltas}}`} onClick={iniciarTreino}> Iniciar </button> 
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

                <button id="iniciar_treino_intervalado" value={`{"id": ${treino.id}, "tipo": "intervalado", "numTiros": ${treino.numeroTiros}, "numVoltas": ${treino.numeroVoltas}, "tmpDescanso": ${treino.tempoDescanso}}`} onClick={iniciarTreino}> Iniciar </button>
            </div>
        )
    }
}


export default IniciarTreinoCard;