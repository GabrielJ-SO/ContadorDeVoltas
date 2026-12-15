


export function loadAtleta() {
    const sessaoAtiva = JSON.parse(sessionStorage.getItem('atleta'));

    if (sessaoAtiva) return sessaoAtiva;

    const sessaoSalva = JSON.parse(localStorage.getItem('save'));

    if (sessaoSalva?.manterConectado === true) {
        sessionStorage.setItem('atleta', JSON.stringify(sessaoSalva));
        return sessaoSalva;
    }

    return null;
}