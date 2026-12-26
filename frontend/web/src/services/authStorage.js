import { session, local } from "../utils/storage.js";
import  STORAGE_KEYS  from '../constants/storageKeys.js';

export const getAtletaId = () => {
    return session.get(STORAGE_KEYS.ATLETA).id;
}

export const getAtletaTag = () => {
    return session.get(STORAGE_KEYS.ATLETA).tag;

}

export const updateAtletaTag = (newTag) => {
    session.update(STORAGE_KEYS.ATLETA, 'tag', newTag);
    local.update(STORAGE_KEYS.SAVE, 'tag', newTag);
}