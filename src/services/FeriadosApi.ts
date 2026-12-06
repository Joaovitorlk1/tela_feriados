import axios from "axios";

const API_BANCO = 'http://localhost:3000/api/feriados'
const API_OFICIAIS = 'http://localhost:3001/feriadosOficiais'


export interface Feriado {
  feriadoId? : number;
  descricaoFeriado: string;
  feriadoTipo: string;
  feriadoData: string;
}

export interface FeriadoOficial {
  id: number;
  descricao: string;
  data: string;
  tipo: string;
}

export async function buscarFeriadoPorDesc(descricao: string): Promise<FeriadoOficial | undefined> {
  // O json-server permite filtrar automaticamente pela URL usando ?descricao=...
  const resposta = await axios.get<FeriadoOficial[]>(`${API_OFICIAIS}?descricao=${encodeURIComponent(descricao)}`)
  
  // Se encontrou algum resultado na lista, devolve o primeiro:
  return resposta.data[0]
}
// --- Função para verificar se um feriado já consta como oficial ---
export async function EhFeriadoOficial(data: string): Promise<boolean> {
  const resposta = await axios.get<FeriadoOficial[]>(`${API_OFICIAIS}?data=${data}`)
  return resposta.data.length > 0
}

export async function obterTodosFeriados(): Promise<Feriado[]> {
  const resposta = await axios.get<Feriado[]>(API_BANCO)
  return resposta.data
}

export async function adicionarFeriado(feriado: Feriado): Promise<Feriado[]> {
  const resposta = await axios.post<Feriado[]>(API_BANCO, feriado)
  return resposta.data
}
//O método put do Axios é utilizado para fazer uma requisição HTTP PUT
//cujo objetivo é atualizar ou substituir completamente um registro que já existe no servidor.

export async function editarFeriado(id: number, feriado: Feriado): Promise<Feriado> {
  const resposta = await axios.put<Feriado>(`${API_BANCO}/${id}`, feriado)
  return resposta.data
}

// Foi utilizado Promise<void>, pois excluir feriado nao precisa de retorno
export async function excluirFeriado(id: number): Promise<void> {
  await axios.delete(`${API_BANCO}/${id}`)
}

export function extrairMesDia(dataCompleta: string): string{
  const partes = dataCompleta.split('-')
  return `${partes[1]}-${partes[2]}`
}