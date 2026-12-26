
import { useState } from 'react';

import { AtletaConfig } from '../../components/Configs/Configs';

import './style.css';


const settings = {
    atleta: <AtletaConfig />
};

function Settings() {
    const [config, setConfig] = useState('atleta');

    
    return (
        <>
            <header id="settings_header">
                <select value={config} onChange={e => setConfig(e.target.value)}>
                    <option value="atleta"> Atleta </option>
                </select>
            </header>

            <div className="container-settings">
                {settings[config]}
            </div>
        </>
    )
}


export default Settings;


