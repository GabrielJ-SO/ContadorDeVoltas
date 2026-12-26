
const criarStorage = (storage) => ({
  get(chave, padrao = null) {
    try {
      const valor = storage.getItem(chave);
      return valor !== null ? JSON.parse(valor) : padrao;
    } catch {
      return padrao;
    }
  },
  set(chave, valor) {
    try {
      storage.setItem(chave, JSON.stringify(valor));
    } catch {
      
    }
  },
  update() {
    // Falta terminar
  },
  remove(chave) {
    storage.removeItem(chave);
  },
});

export const local = criarStorage(window.localStorage);
export const session = criarStorage(window.sessionStorage);