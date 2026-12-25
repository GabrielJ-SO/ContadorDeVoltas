
import { millisToTime, getDate } from '../../utils/formatters';
import './style.css';


function TreinoCard({ treino }) {

    const treinoEstadoToString = (estado) => {
        switch (estado) {
            case 'NAO_INICIADO': return 'Pronto';
            case 'CONCLUIDO': return 'Concluido';
            case 'EM_ANDAMENTO': return 'Ativo';
            case 'INCOMPLETO': return 'Inconcluso';
            default: return 'Indefinido';
        }
    }
    const dataTreino = treino.dataHora ? getDate(treino.dataHora) : '--/-/--';
    const statusTreino = treinoEstadoToString(treino.estado);

    const statusClass = statusTreino === 'Concluido'
        ? 'status-concluido'
        : statusTreino === 'Pronto'
            ? 'status-pronto'
            : statusTreino === 'Ativo'
                ? 'status-ativo'
                : statusTreino === 'Inconcluso'
                    ? 'status-inconcluso'
                    : '';

                    
    if (treino.tipo == 'LivreResponse') {
        return (
            <div className="treino-card">
                <div id='left'>
                    <h2> {treino.nome}</h2>
                    <div className="infos" ><h2>Tipo:  </h2> <p> Livre</p></div>
                    <div className="infos"><h2>Tempo: </h2> <p> {treino.tempoTotalMS > 0 ? `${millisToTime(treino.tempoTotalMS)}` : '--:--'}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p className={statusClass}> {statusTreino}</p></div>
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
                    <div className="infos"><h2>Tempo: </h2> <p> {treino.tempoTotalMS > 0 ? `${millisToTime(treino.tempoTotalMS)}` : '--:--'}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p className={statusClass}> {statusTreino}</p></div>
                </div>
            </div>
        )
    }
    else if (treino.tipo == 'IntervaladoResponse') {
        return (

            <div className="treino-card">
                <div id='left'>
                    <h2> {treino.nome}</h2>
                    <div className="infos"><h2>Tipo:  </h2> <p> Intervalado</p></div>
                    <div className="infos"><h2>Tempo: </h2> <p> {treino.tempoTotalMS > 0 ? `${millisToTime(treino.tempoTotalMS)}` : '--:--'}</p></div>
                </div>

                <div id="right">
                    <div className="infos"><h2>Data:</h2> <p> {dataTreino}</p></div>
                    <div className="infos"><h2>Status:</h2> <p className={statusClass}> {statusTreino}</p></div>
                </div>
            </div>
        )
    }
}


export default TreinoCard;