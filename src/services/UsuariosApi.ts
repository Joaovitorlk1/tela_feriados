import axios from 'axios'

const API = 'http://localhost:3000/api/usuarios'

export interface Usuario {
    id?: number;
    nome: string;
    email: string;
    senha?: string;
    nascimento?: Date;
    sexo?: string;
}

export interface CredenciaisLogin {
    email: string;
    senha: string;
}

export interface IUsuarioDto {
    dados: Usuario
}

export async function login(credenciais: CredenciaisLogin): Promise<Usuario> {
    const resposta = await axios.post<Usuario>(`${API}/login`, credenciais)
    return resposta.data
}

// Usa a chamada axios.get(URL da API), e retorna os dados
export async function obterTodosUsuarios(): Promise<Usuario[]> {
    const response = await axios.get<Usuario[]>(API)
    return response.data
}
export async function cadastrarUsuario(usuario: Usuario): Promise<Usuario> {
    const resposta = await axios.post<Usuario>(`${API}/${usuario}`)
    return resposta.data
}
export async function excluirUsuario(id: number): Promise<void> {
    await axios.delete(`${API}/${id}`)
    
} 