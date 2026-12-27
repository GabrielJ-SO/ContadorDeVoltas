import { useState } from 'react';

import { getAtletaTag, getAtletaId, updateAtletaTag } from '../../services/authStorage';
import api from '../../services/api.js';
import Popup from '../../components/Popup/Popup';

import './style.css';




export function AtletaConfig() {
    const [aberto, setAberto] = useState(false);
    const [tag, setTag] = useState(getAtletaTag());

    const [novaTag, setNovaTag] = useState(new Array(24).fill('0'));
    const [contador, setContador] = useState(0);

    const handleKeyDown = (e) => {
        if ((e.key === 'Backspace' || e.key === 'Delete') && contador > 0) {
            setNovaTag(novaTag.toReversed().map((item, i, arr) => (i < 23 ? arr[i+1] : '0')).toReversed());
            setContador(contador - 1);
        }

        if (/^[0-9a-fA-F]$/.test(e.key) && contador <= 23) {
            setNovaTag(novaTag.map((item, i, arr) => (i < 23 ? arr[i+1] : e.key.toUpperCase())));
            setContador(contador + 1);
        }

    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(novaTag.join(''));

        const body = {
            tag: novaTag.join('')
        };

        try {
            const response = await api.patch(`/atleta/${getAtletaId()}/tag/update`, body);
        }
        catch (error) {
            console.log(error);
        }
    }

    const atualizarTag = () => {
        updateAtletaTag(novaTag.join(''));
        setTag(getAtletaTag());
    }
    
    return (
        <>
            <div className="config-card" id='atleta_tag_config'>
                <div className='left'> <h2>Tag:  {!tag ? 'Indefinida' : tag} </h2> </div>
                <div className="right"> <button onClick={() => setAberto(true)}> Alterar Tag </button> </div>
            </div>


            <Popup aberto={aberto} aoFechar={() => setAberto(false)} titulo='Alterar Tag'>
                <form onSubmit={handleSubmit} id='atleta_tag_config_form'>
                    <input type="text" size={30}  value={novaTag.join('')} onKeyDown={handleKeyDown} onChange={() => {}} required/>
                    <button type='submit' onClick={atualizarTag}> Salvar </button>
                </form>
            </Popup>
        </>
    )
}