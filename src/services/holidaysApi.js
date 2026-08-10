const feriados = [
  {
    id: gerarIdFeriado(),
    data: "2026-01-01",
    nome: "Ano Novo",
    descricao: "Celebração do novo ano civil",
  },
  {
    id: gerarIdFeriado(),
    data: "2026-02-17",
    nome: "Carnaval",
    descricao: "Festa popular com desfiles, músicas e fantasias"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-03-04",
    nome: "Quarta-feira de Cinzas",
    descricao: "Início da Quaresma, 40 dias antes da Páscoa"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-04-03",
    nome: "Sexta-feira Santa",
    descricao: "Comemoração da crucificação de Jesus Cristo"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-04-21",
    nome: "Tiradentes",
    descricao: "Independência do Brasil"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-05-01",
    nome: "Dia do Trabalho",
    descricao: "Celebração dos trabalhadores"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-05-14",
    nome: "Corpus Christi",
    descricao: "Celebração da Eucaristia no calendário católico"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-09-07",
    nome: "Independência do Brasil",
    descricao: "Proclamação da Independência do Brasil"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-10-12",
    nome: "Nossa Senhora Aparecida",
    descricao: "Padroeira do Brasil"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-11-02",
    nome: "Finados",
    descricao: "Dia de homenagem aos falecidos"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-11-15",
    nome: "Proclamação da República",
    descricao: "Proclamação da República Federativa Brasileira"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-11-20",
    nome: "Consciência Negra",
    descricao: "Celebração da cultura afro-brasileira"
  },
  {
    id: gerarIdFeriado(),
    data: "2026-12-25",
    nome: "Natal",
    descricao: "Celebração do nascimento de Jesus Cristo"
  }
];
export function obterTodosFeriados() {
  return feriados;
}
export function gerarIdFeriado() {
  return crypto.randomUUID().substring(0, 4)
}
// API: Obter feriados de um mês específico
export function obterFeriadosPorMês(mês) {
  const mêsStr = String(mês).padStart(2, "0");
  return feriados.filter(f => f.data.includes(`-${mêsStr}-`));
}

// API: Obter feriados de um ano
export function obterFeriadosPorAno(ano) {
  return feriados.filter(f => f.data.startsWith(`${ano}-`));
}
//API: procurar feriado por id
export function buscarFeriadoPorId(id) {
  const idMinusculo = id.toLowerCase()
  return feriados.filter(f =>
    f.id.toLowerCase().includes(idMinusculo)
  );
}
// API: Procurar feriado por nome
export function buscarFeriadoPorNome(nome) {
  const nomeMinúscula = nome.toLowerCase();
  return feriados.filter(f =>
    f.nome.toLowerCase().includes(nomeMinúscula) ||
    f.descricao.toLowerCase().includes(nomeMinúscula)
  );
}
// API: Verificar se uma data é feriado
export function éFeriado(dataString) {
  return feriados.some(f => f.data === dataString);
}

// API: Obter próximo feriado a partir de uma data
export function obterProximoFeriado(dataDe = new Date().toISOString().split('T')[0]) {
  return feriados.find(f => f.data >= dataDe);
}

// API: Obter feriados em intervalo de datas
export function obterFeriadosEntre(dataInício, dataFim) {
  return feriados.filter(f => f.data >= dataInício && f.data <= dataFim);
}