import { useNavigate } from 'react-router-dom';

import './style.css'


function Login() {
    const navigate = useNavigate()

    return (
        <div className='container-login'>
            <form className='form-login'>
                <h1> Login </h1>
                <input name='nome' placeholder='nome' type="text"/>
                <input name='senha' placeholder='senha' type="password"/>
                <label className='checkbox-label'>
                    <input name='manter_conectado' className='checkbox-input' type="checkbox"/>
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