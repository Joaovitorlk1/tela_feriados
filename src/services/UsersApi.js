import { STORAGE_KEYS } from '@/constants/const'
import {ref} from 'vue'
const usuarios = ref([
    {
        id   : "",
        nome : "",
        email: "",
        senha: "",
        dataNascimento: "",
        sexo: "",
    }
])
//têm usuarios no localStorage? se sim adiciona 
export function obterTodosUsuarios(){
    const dados = localStorage.getItem(STORAGE_KEYS.USUARIOS)
    return dados ? JSON.parse(dados) : []
}
export default usuarios 