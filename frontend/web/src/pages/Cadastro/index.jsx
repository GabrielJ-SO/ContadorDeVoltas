import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

import api from '../../services/api.js'

import './style.css'


function Cadastro() {
    const navigate = useNavigate();

    const [nome, setNome] = useState();
    const [senha, setSenha] = useState();

    async function handleSubmit(e) {
        e.preventDefault();

        const body = {
            'nome': nome,
            'senha': senha
        };

        try {
            const info = await api.post('/atleta', body);
            sessionStorage.setItem('atleta', JSON.stringify(info.data));

            navigate("/");
        }
        catch (error) {           
            alert('Nome de atleta já cadastrado.');
        }
    }

    return (
        <div className='container-cadastro'>
            <form onSubmit={handleSubmit} className='form-cadastro'>
                <h1> Cadastro </h1>
                <input name='nome' placeholder='nome' type="text" onChange={ (e) => setNome(e.target.value) } />
                <input name='senha' placeholder='senha' type="password" onChange={ (e) => setSenha(e.target.value) }/>
                <button type='submit'> Cadastrar </button>
            </form>

            <p>Já possui login?</p>
            <button onClick={() => {navigate("/")}} className='btn-outline'>Ir para Login</button>
        </div>
    )
}

export default Cadastro;