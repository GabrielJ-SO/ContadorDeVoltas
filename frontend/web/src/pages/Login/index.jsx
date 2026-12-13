import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import api from '../../services/api.js'

import './style.css'


function Login() {
    const navigate = useNavigate()

    const [nome, setNome] = useState();
    const [senha, setSenha] = useState();
    const [manterConectado, setManterConectado] = useState();

    async function handleSubmit(e) {
        e.preventDefault();

        const body = { 
            'nome': nome,
            'senha': senha
        };

        try {
            const info = await api.post('/atleta/login', body);
            const atleta = info.data;

            sessionStorage.setItem('atleta', JSON.stringify(atleta));

            if (manterConectado == 'on') {
                localStorage.setItem('save', JSON.stringify({id: atleta.id, nome: atleta.nome, tag: atleta.tagRFID, manterConectado: true}))
            }

            navigate("/");
        }
        catch (error) {
            alert(" Usuario ou senha inválidos. ");
        }

    }

    return (
        <div className='container-login'>
            <form onSubmit={handleSubmit} className='form-login'>
                <h1> Login </h1>
                <input name='nome' placeholder='nome' type="text" onChange={(e) => setNome(e.target.value)} />
                <input name='senha' placeholder='senha' type="password" onChange={(e) => setSenha(e.target.value)} />
                <label className='checkbox-label'>
                    <input name='manter_conectado' className='checkbox-input' type="checkbox" onChange={(e) => setManterConectado(e.target.value)} />
                    <span> Me mantenha conectado</span>
                </label> 
                <button type='submit'> Entrar </button>
            </form>

            <p>Não possui login?</p>
            <button onClick={() => {navigate("/cadastro")}} className='btn-outline'>Cadastar</button>
        </div>
    )

}  

export default Login;