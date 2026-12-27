import { useEffect, useRef } from "react";

import { CgCloseR } from "react-icons/cg";

import './style.css'

function Popup({ aberto, aoFechar, titulo, children }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (aberto && !dialog.open) dialog.showModal();
        if (!aberto && dialog.open) dialog.close();
    }, [aberto]);

    return (
        <dialog ref={ref} onClose={aoFechar} onClick={(e) => e.target === ref.current && aoFechar()} >
            <div className="dialog-main">
                <header>
                    <h2>{titulo}</h2> <button onClick={aoFechar}> <CgCloseR className="icon"/> </button> 
                </header>
                {children}
            </div>
        </dialog>
  );
}

export default Popup;