

import { millisToTime, getDate } from '../../utils/formatters';
import './style.css';


function TreinoCard({ treino }) {

    const treinoEstadoToString = (estado) => {
        switch (estado) {
            case 'NAO_INICIADO': return 'Preparado';
            case 'CONCLUIDO':    return 'Concluido';
            default:           return '...'; 
        }
    }

    const dataTreino = treino.dataHora ? getDate(treino.dataHora) : '--/-/--';
    console.log(dataTreino);

    if (treino.tipo == 'LivreResponse') {
        return (
            <div className="treino-card">
                <div id='left'>
                    <h2> {treino.nome}</h2>
                    <div className="infos"><h2>Tipo:  </h2> <p> Corrida</p></div>
                    <div className="infos"><h2>Tempo: </h2> <p> {`${millisToTime(treino.tempoTotalMS)}`}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p> {`${treinoEstadoToString(treino.estado)}`}</p></div>
                </div>
            </div>
        )
    }
    else if (treino.tipo == 'CorridaResponse') {
        return (
            <div className="treino-card">
                <div id='left'>
                    <h2> {treino.nome}</h2>
                    <div className="infos"><h2>Tipo:  </h2> <p> Corrida</p></div>
                    <div className="infos"><h2>Tempo: </h2> <p> {`${millisToTime(treino.tempoTotalMS)}`}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p> {`${treinoEstadoToString(treino.estado)}`}</p></div>
                </div>
            </div>
        )
    }
    else if (treino.tipo == 'IntervaladoResponse') {
        return (
            
            <div className="treino-card">
                <div id='left'>
                    <h2> {treino.nome}</h2>
                    <div className="infos"><h2>Tipo:  </h2> <p> Corrida</p></div>
                    <div className="infos"><h2>Tempo: </h2> <p> {`${millisToTime(treino.tempoTotalMS)}`}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p> {`${treinoEstadoToString(treino.estado)}`}</p></div>
                </div>
            </div>
        )
    }
}


export default TreinoCard;