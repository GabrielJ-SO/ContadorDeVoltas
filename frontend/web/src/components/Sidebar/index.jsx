import { NavLink } from "react-router-dom";

import { TbSquareChevronsRightFilled } from "react-icons/tb";
import { FiSettings } from "react-icons/fi";
import { GiWeightLiftingUp } from "react-icons/gi";
import { PiHouseLineBold } from "react-icons/pi";
import { BiRun, BiExit} from "react-icons/bi";

import { local, session} from '../../utils/storage.js'
import STORAGE_KEYS from '../../constants/storageKeys.js'

import './style.css'

function Sidebar({ nome, descricao, children}) {
    
    function openSidebar() {
        document.getElementById('sidebar').classList.toggle('open-sidebar');
    }

    function handleItem(e) {
        document.getElementsByClassName('side-item active')[0].classList.remove('active');
        e.currentTarget.parentElement.classList.add('active');
    }

    function exit() {
        session.remove(STORAGE_KEYS.ATLETA);
        local.remove(STORAGE_KEYS.SAVE);
        location.reload();
    }

    return (
        <>  
        <div className="sidebar-body">
            <nav id="sidebar">
                <div id="sidebar_content">
                    <div id="atleta">
                        <img src="favicon.svg" alt='avatar' id="atleta_avatar" />
                        
                        <p id="atleta_infos">
                            <span className="item-description"> {nome} </span>
                            <span className="item-description"> {descricao} </span>
                        </p>
                    </div>

                    <ul id="side_items">
                        <li className="side-item active">
                            <NavLink to="/" onClick={handleItem}>
                                <PiHouseLineBold className="sidebar-icon"/>
                                <span className="item-description"> Home </span>
                            </NavLink>
                        </li>

                        <li className="side-item">
                            <NavLink to="criar_treino" onClick={handleItem}>
                                <BiRun className="sidebar-icon"/>
                                <span className="item-description"> Criar Treino </span>
                            </NavLink>
                        </li>

                        <li className="side-item">
                            <NavLink to="treinos" onClick={handleItem}>
                                <GiWeightLiftingUp className="sidebar-icon"/>
                                <span className="item-description"> Treinos </span>
                            </NavLink>
                        </li>

                        <li className="side-item">
                            <NavLink to="settings" onClick={handleItem}>
                                <FiSettings className="sidebar-icon"/>
                                <span className="item-description"> Configurações </span>
                            </NavLink>
                        </li>
                    </ul>

                    <button id="open_btn" onClick={openSidebar}>
                        <TbSquareChevronsRightFilled id="open_btn_icon"/>
                    </button>
                </div>

                <div id="logout">
                    <button id="logout_btn" onClick={exit}>
                        <BiExit className="sidebar-icon" />
                        <span className="item-description"> Sair </span>
                    </button>
                </div>
            </nav>

            <main>
                {children}
            </main>
        </div>
        </>
    )
    
}

export default Sidebar;