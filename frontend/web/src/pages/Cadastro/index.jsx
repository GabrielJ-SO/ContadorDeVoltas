import { useNavigate } from 'react-router-dom';

import './style.css'


function Cadastro() {
    const navigate = useNavigate();

    return (
        <div className='container-cadastro'>
            <form className='form-cadastro'>
                <h1> Cadastro </h1>
                <input name='nome' placeholder='nome' type="text" />
                <input name='senha' placeholder='senha' type="password" />
                <button type='submit'> Cadastrar </button>
            </form>

            <p>Já possui login?</p>
            <button onClick={() => {navigate("/")}} className='btn-outline'>Ir para Login</button>
        </div>
    )
}

export default Cadastro;