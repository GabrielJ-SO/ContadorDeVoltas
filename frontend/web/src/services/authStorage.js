import { session } from "../utils/storage.js";
import  STORAGE_KEYS  from '../constants/storageKeys.js';

export const getAtletaId = () => {
    return session.get(STORAGE_KEYS.ATLETA).id;
}