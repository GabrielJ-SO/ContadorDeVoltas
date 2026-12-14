
import Sidebar from '../../components/Sidebar'

import './style.css'

function Home() {
    const atleta = JSON.parse(sessionStorage.getItem('atleta'));

    return (
        <>
            <Sidebar nome={atleta.nome} descricao={'Atleta'}> </Sidebar>       
        </>
    )
    
}

export default Home;