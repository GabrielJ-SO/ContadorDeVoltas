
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
  update(key, item, newValue) {
    try {
      const obj = JSON.parse(storage.getItem(key));
      obj[item] = newValue;
      storage.setItem(key, JSON.stringify(obj));
    }
    catch(error){
      console.log(error.message);
    }
  },
  remove(chave) {
    storage.removeItem(chave);
  },
});

export const local = criarStorage(window.localStorage);
export const session = criarStorage(window.sessionStorage);