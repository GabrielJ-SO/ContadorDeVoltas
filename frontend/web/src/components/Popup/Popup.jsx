import { useEffect, useRef } from "react";

import './style.css'

function Popup({ aberto, aoFechar, titulo, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (aberto && !dialog.open) dialog.showModal();
    if (!aberto && dialog.open) dialog.close();
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      onClose={aoFechar}
      onClick={(e) => e.target === ref.current && aoFechar()}
      style={{ padding: 0, border: "none", borderRadius: 8 }}
    >
      <div style={{ padding: 24 }}>
        <h2>{titulo}</h2>
        {children}
        <button onClick={aoFechar}>Fechar</button>
      </div>
    </dialog>
  );
}

export default Popup;