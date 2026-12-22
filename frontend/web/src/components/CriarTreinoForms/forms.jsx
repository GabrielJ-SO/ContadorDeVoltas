import { useState } from 'react';

import api from '../../services/api.js';
import { getAtletaId } from '../../services/authStorage.js';
import { timeToMillis } from '../../utils/formatters.js';

import './style.css'


export function TreinoLivreForm() {
    const [nome, setNome] = useState();

    async function handleSubmit(e) {
    e.preventDefault();

    const body = {
        'nome': nome,
        'tipo': 0,
        'atleta': {'id': getAtletaId()}
    };

    try {
        const response = await api.post('/treinos/livre/criar', body);
        console.log(response);
    }
    catch (error) {
        console.log(error);
    }

}

    return (
        <>
            <form className='criar-treino-form' id="treino_corrida" onSubmit={handleSubmit}>
                <input type="text" name="nomeTreino" placeholder='Nome do treino' onChange={(e) => setNome(e.target.value)}/>
                <button type='submit'> Criar Treino </button>
            </form>
        </>
    )
}

export function TreinoCorridaForm() {
    const [nome, setNome] = useState();
    const [numeroVoltas, setNumeroVoltas] = useState();

    async function handleSubmit(e) {
        e.preventDefault();
    
        const body = {
            'nome': nome,
            'numeroVoltas': numeroVoltas,
            'tipo': 1,
            'atleta': {'id': getAtletaId()}
        }

        try {
            const response = await api.post('/treinos/corrida/criar', body);
            console.log(response);
        }
        catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <form className='criar-treino-form' id="treino_corrida" onSubmit={handleSubmit}>
                <input type="text" name="nomeTreino" placeholder='Nome do treino' onChange={(e) => setNome(e.target.value)}/>
                <input type='number' name='numeroVoltas' min={1} placeholder='Número de voltas' required onChange={(e) => setNumeroVoltas(e.target.value)}></input>
                <button type='submit'> Criar Treino </button>
            </form>
        </>
    ) 
}

export function TreinoIntervaladoForm() {
    const [nome, setNome] = useState();
    const [numeroIntervalos, setNumeroIntervalos] = useState();
    const [numeroVoltas, setNumeroVoltas] = useState();
    const [tempoDescanso, setTempoDescanso] = useState();

    async function handleSubmit(e) {
        e.preventDefault();

        const tempoDescansoMS = timeToMillis(tempoDescanso);

        const body = {
            'nome': nome,
            'numeroVoltas': numeroVoltas,
            'numeroTiros': numeroIntervalos,
            'tempoDescanso': tempoDescansoMS,
            'tipo': 2,
            'atleta': {'id': getAtletaId()}
        }

        try {
            const response = await api.post('/treinos/intervalado/criar', body);
            console.log(response);
        }
        catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <form className='criar-treino-form' id="treino_corrida" onSubmit={handleSubmit}>
                <input type="text" name="nomeTreino" placeholder='Nome do treino' onChange={(e) => setNome(e.target.value)} />
                <input type='number' name='numeroIntervalos' min={1} placeholder='Número de intervalos' onChange={(e) => {setNumeroIntervalos(e.target.value)}} required />
                <input type='number' name='numeroVoltas' min={1} placeholder='Número de voltas por intervalo' onChange={(e) => setNumeroVoltas(e.target.value)} required />
                <input type='time' name='tempoDescanso' placeholder='Tempo de descanso entre intervalos' onChange={(e) => {setTempoDescanso(e.target.value)}} required/>

                <button type='submit'> Criar Treino </button>
            </form>
        </>
    )
}