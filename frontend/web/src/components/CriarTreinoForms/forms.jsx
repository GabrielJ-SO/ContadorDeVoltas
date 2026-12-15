
import './style.css'



export function TreinoLivreForm() {

    return (
        <>
            <form className='criar-treino-form' id="treino_corrida">
                <input type="text" name="nomeTreino" placeholder='Nome do treino'/>
                <button type='submit'> Criar Treino </button>
            </form>
        </>
    )
}

export function TreinoCorridaForm() {
    return (
        <>
            <form className='criar-treino-form' id="treino_corrida">
                <input type="text" name="nomeTreino" placeholder='Nome do treino'/>
                <input type='number' name='numeroVoltas' min={1} placeholder='Número de voltas' required></input>
                <button type='submit'> Criar Treino </button>
            </form>
        </>
    ) 
}

export function TreinoIntervaladoForm() {
    return (
        <>
            <form className='criar-treino-form' id="treino_corrida">
                <input type="text" name="nomeTreino" placeholder='Nome do treino'/>
                <input type='number' name='numeroIntervalos' min={1} placeholder='Número de intervalos' required/>
                <input type='number' name='numeroVoltas' min={1} placeholder='Número de voltas por intervalo' required/>
                <input type='time' name='tempoDescanso' placeholder='Tempo de descanso entre intervalos' required/>

                <button type='submit'> Criar Treino </button>
            </form>
        </>
    )
}