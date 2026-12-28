import axios from 'axios'

const firmware = axios.create({
    baseURL: 'http://192.168.1.150'
});

export default firmware;