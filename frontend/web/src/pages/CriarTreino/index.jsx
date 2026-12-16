import { useState } from 'react';

import {TreinoLivreForm, TreinoCorridaForm, TreinoIntervaladoForm} from '../../components/CriarTreinoForms/forms.jsx';

import './style.css'


const forms = {
    livre: <TreinoLivreForm />,
    corrida: <TreinoCorridaForm />,
    intervalado: <TreinoIntervaladoForm />,
};

const treino = {
    livre: "Criar Treino Livre",
    corrida: "Criar Treino Corrida",
    intervalado: "Criar treino Intervalado"
}

function CriarTreino() {
    const [tipo, setTipo] = useState('livre');


    return (
        <> 
            
            <header id='criar_treino_header'>


                <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                    <option value="livre"> Treino Livre </option>
                    <option value="corrida"> Treino Corrida </option>
                    <option value="intervalado"> Treino Intervalado </option>
                </select>
            </header>
            

            <div id="treino_form_container">
                <h1> {treino[tipo]} </h1>
                {forms[tipo]}
            </div>
            
        </>
    )
}

export default CriarTreino;