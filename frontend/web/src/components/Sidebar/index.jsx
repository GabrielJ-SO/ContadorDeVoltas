import { TbSquareChevronsRightFilled } from "react-icons/tb";
import { FiSettings } from "react-icons/fi";
import { GiWeightLiftingUp } from "react-icons/gi";
import { PiHouseLineBold } from "react-icons/pi";
import { BiRun, BiExit} from "react-icons/bi";


import './style.css'


function Sidebar({ nome, descricao, children}) {
    
    function openSidebar() {
        document.getElementById('sidebar').classList.toggle('open-sidebar');
    }

    function handleItem(e) {
        document.getElementsByClassName('side-item active')[0].classList.remove('active');
        e.currentTarget.classList.add('active');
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
                        <li className="side-item active" onClick={handleItem}>
                            <a href="#">
                                <PiHouseLineBold className="sidebar-icon"/>
                                <span className="item-description"> Home </span>
                            </a>
                        </li>

                        <li className="side-item" onClick={handleItem}>
                            <a href="#">
                                <BiRun className="sidebar-icon"/>
                                <span className="item-description"> Iniciar Treino </span>
                            </a>
                        </li>

                        <li className="side-item" onClick={handleItem}>
                            <a href="#">
                                <GiWeightLiftingUp className="sidebar-icon"/>
                                <span className="item-description"> Treinos </span>
                            </a>
                        </li>

                        <li className="side-item" onClick={handleItem}>
                            <a href="#">
                                <FiSettings className="sidebar-icon"/>
                                <span className="item-description"> Configurações </span>
                            </a>
                        </li>
                    </ul>

                    <button id="open_btn" onClick={openSidebar}>
                        <TbSquareChevronsRightFilled id="open_btn_icon"/>
                    </button>
                </div>

                <div id="logout">
                    <button id="logout_btn">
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