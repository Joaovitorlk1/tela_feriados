<script setup>
import { ref, computed, onMounted, reactive } from 'vue';
import { obterTodosFeriados,} from '../services/holidaysApi.js';
import { STORAGE_KEYS } from '@/constants/const.js';

// Array para armazenar erros :
const erros = ref([])
const temErro = ref(false)
//Array para armazenar validação bem sucedida:
const msgSucesso = ref([])
function limparMsgSucesso() {
    msgSucesso.value = []
}
// Função para limpar erros da tela:
function limparErros() {
    erros.value = []
    temErro.value = false
}
let ordenCres = ref(true) 
// Função para trocar ordenação de listagem :
function trocarOrdenacao(){
    ordenCres.value = !ordenCres.value
    feriados.value = [...feriados.value].reverse()
    return feriados.value
}
// Array que irá guardar os feriados:
const feriados = ref([]);
// Constante que irá iniciar quando um usuário clicar em editar feriado:
const feriadoSelecionado = ref(null)
// Diálogo de exclusão do feriado:
const dialogExcluir = ref(false)
// Variável que representa os valores digitados no modal editar feriado:
const formEdicao = reactive({
    descricaoFeriado: '',
    feriadoTipo: '',
    feriadoData: ''
})
// Assim que o modal editar é 'aberto', copio os valores do array original
function abrirModalEdicao(feriado) {
    feriadoSelecionado.value = feriado
    formEdicao.descricaoFeriado = feriado.descricaoFeriado
    formEdicao.feriadoTipo = feriado.feriadoTipo
    formEdicao.feriadoData = feriado.feriadoData
    mostrarModalEditar.value = true
}
// Validar e depois salvar a edição do feriado
function salvarEdicao() {
    if (!feriadoSelecionado.value) return
    const index = feriados.value.findIndex(
        f => f.feriadoId === feriadoSelecionado.value.feriadoId
    )

    if (index !== -1) {
        feriados.value[index] = {
            ...feriados.value[index],
            descricaoFeriado: formEdicao.descricaoFeriado,
            feriadoTipo: formEdicao.feriadoTipo,
            feriadoData: formEdicao.feriadoData
        }
        feriados.value
        salvarFeriadosStorage()
    }
    fecharModalEditarFeriado()
}
// Filtros externos
const filtros = reactive({
    id: "",
    dataInicial: '',
    dataFinal: '',
    descricao: '',
    tipo: 'Nacional'
});
const novoFeriado = reactive({
    feriadoId: crypto.randomUUID().substring(0, 4),
    descricaoFeriado: '',
    feriadoTipo: 'Nacional',
    feriadoData: ''
});
const telaAddFeriado = ref(false)
function abrirTelaAddFeriado() {
    telaAddFeriado.value = true
}
function fecharTelaAddFeriado() {
    telaAddFeriado.value = false
}
const mostrarTela = ref(false)
function abrirTelaFeriados() {
    mostrarTela.value = true
}
function fecharTelaFeriados() {
    mostrarTela.value = false
}
const mostrarModalEditar = ref(false)
function fecharModalEditarFeriado() {
    mostrarModalEditar.value = false
}
// Computed para feriados filtrados
const feriadosFiltrados = computed(() => {
    let filtrados = feriados.value;
    if (filtros.dataInicial) {
        filtrados = filtrados.filter(f => f.feriadoData >= filtros.dataInicial);
    }
    if (filtros.dataFinal) {
        filtrados = filtrados.filter(f => f.feriadoData <= filtros.dataFinal);
    }
    if (filtros.id) {
        const id = filtros.id.toLowerCase()
        filtrados = filtrados.filter(f => f.feriadoId.toLowerCase().includes(id)
        )
    }
    if (filtros.descricao) {
        const desc = filtros.descricao.toLowerCase();
        filtrados = filtrados.filter(f =>
            f.descricaoFeriado.toLowerCase().includes(desc)
        );
    }
    if (filtros.tipo && filtros.tipo !== 'Nacional') { // Nacional mostra todos, outros filtram
        filtrados = filtrados.filter(f => f.feriadoTipo === filtros.tipo);
    }
    return filtrados;
});
// Função para excluir feriado :
function excluirFeriado(feriado) {
    if (!feriado?.feriadoId) return

    feriados.value = feriados.value.filter(item => item.feriadoId !== feriado.feriadoId)
    salvarFeriadosStorage()
}
function confirmarExclusao() {
    if (!feriadoSelecionado.value) return
    excluirFeriado(feriadoSelecionado.value)
    dialogExcluir.value = false
    feriadoSelecionado.value = null
}
function abrirModalExclusao(feriado) {
    feriadoSelecionado.value = feriado
    dialogExcluir.value = true
}
// Função auxiliar para Salvar no LocalStorage
function salvarFeriadosStorage() {
    localStorage.setItem(STORAGE_KEYS.FERIADOS, JSON.stringify(feriados.value))
}

// Função auxiliar para pegar os feriados já salvos e carregar no LocalStorage
function carregarFeriadosStorage() {
    const feriadosSalvos = localStorage.getItem(STORAGE_KEYS.FERIADOS)
    return feriadosSalvos ? JSON.parse(feriadosSalvos) : []
}
//onMounted para Carregar feriados
onMounted(() => {
    // Carregar PRIMEIRO no LocalStorage (Se existir!)
    const feriadosSalvosnoStorage = carregarFeriadosStorage()
    // Carregar feriados da Api
    const feriadosApi = obterTodosFeriados().map(f => ({
        feriadoId: f.id,
        descricaoFeriado: f.nome,
        feriadoTipo: 'Nacional', // API não tem tipo, assumir Nacional
        feriadoData: f.data
    }));
    // Carregar do LocalStorage + Api :
    feriados.value = (feriadosSalvosnoStorage.length > 0
        ? feriadosSalvosnoStorage : feriadosApi)
    //Por fim Salvar tudo em LocalStorage
    salvarFeriadosStorage()
});
function validarFeriado() {
    limparErros()
    if (!novoFeriado.descricaoFeriado?.trim() || !novoFeriado.feriadoData) {
        erros.value.push("informe a descrição")
    }
    // Valida se o ano adicionado é menor que o ano atual?
    const anoAtual = new Date().getFullYear()
    const anoSelecionado = new Date(novoFeriado.feriadoData).getFullYear()

    if (anoSelecionado < anoAtual) {
        erros.value.push("Não é permitido adicionar um ano anterior ao atual")
        novoFeriado.feriadoData = ""
    }

    // Valida se um número foi digitado no input:
    if (/\d/.test(novoFeriado.descricaoFeriado)) {
        erros.value.push("Não adicione números no campo descrição")
        novoFeriado.descricaoFeriado = ""
    }
    temErro.value = true
    return {
        valido: erros.value.length === 0,
        erros: erros.value,
        msgSucesso: erros.value.length === 0 ? msgSucesso.value.push("Feriado Cadastrado!") : []
    }
}
function formatarDataParaExibir(data) {
    if (!data || typeof data !== 'string') return ''
    const [ano, mes, dia] = data.split('-')
    if (!dia || !mes || !ano) return data
    return `${dia}/${mes}/${ano}`
}
//Adicionar feriados:
function adicionarFeriado() {
    const validacao = validarFeriado()
    if (!validacao.valido) {
        return
    }
    const novoId = crypto.randomUUID().substring(0, 4)
    // 'push' adiciona valores as variáveis em 'novoFeriado'
    feriados.value.push({
        feriadoId: novoId,
        descricaoFeriado: novoFeriado.descricaoFeriado,
        feriadoTipo: novoFeriado.feriadoTipo,
        feriadoData: novoFeriado.feriadoData,
    })
    feriados.value 
    salvarFeriadosStorage()
    // Resetar o objeto:
    novoFeriado.descricaoFeriado = '';
    novoFeriado.feriadoTipo = 'Nacional';
    novoFeriado.feriadoData = '';
}
// Funções para filtros
function limparFiltros() {
    filtros.dataInicial = '';
    filtros.dataFinal = '';
    filtros.descricao = '';
    filtros.tipo = 'Nacional';
}
</script>

<template>
    <div class="vh-100 bg-secondary-subtle">
        <div v-if="erros.length" class="alert alert-danger position-fixed end-0 bottom-0 m-5" style="z-index: 9999">
            <div>
                <div @click="limparErros" class="btn btn-close position-absolute top-0 end-0 m-2"></div>
                <ul>
                    <li class="mt-2" v-for="erro in erros" :key="erro">{{ erro }}</li>
                </ul>
            </div>
        </div>
        <div v-if="msgSucesso.length" class="alert alert-success position-fixed end-0 bottom-0" style="z-index: 9999;">
            <div>
                <div @click="limparMsgSucesso" class="btn btn-close position-absolute top-0 end-0 m-2"></div>
                <ul>
                    <li class="mt-2" v-for="sucesso in msgSucesso" :key="sucesso">{{ sucesso }}</li>
                </ul>
            </div>
        </div>
        <nav class="navbar navbar-dark bg-dark fixed-top" style="z-index: 1000;">
            <div class="container-fluid">
                <i><a @click="abrirTelaFeriados" class="text-light" style="text-decoration: none;">
                        <i class="bi bi-calendar-check me-2"></i>Abrir Tela Feriados
                    </a>
                </i>
                <i class="text-light">
                    <a class="text-light" style="text-decoration: none;"><i class="bi bi-person ms-2"></i>Consultar
                        Usuários</a>
                </i>
            </div>
        </nav>
        <div v-show="mostrarTela" class=" container-xxl card border-secondary mb-3 mt-3"
            style="position:relative; z-index: 1100;">
            <div class="card-header bg-secondary-subtle row">
                <div class="border-success row">Cadastro de feriados</div>
                <div @click="fecharTelaFeriados" class="btn-sm btn-close ms-auto"></div>
            </div>
            <div class="card-body">
                <div class="row">
                    <div class="col-lg-2 col-md-6 ">
                        <div class="m-auto">Date Inicial</div>
                        <input v-model="filtros.dataInicial" class="col-sm-12 form-control-sm form-control" type="date"
                            name="" id="">
                    </div>
                    <div class="col-lg-2 col-md-6 ">
                        <div class="m-auto">Date Final</div>
                        <input v-model="filtros.dataFinal" class="form-control-sm form-control col-sm-12" type="date"
                            name="" id="">
                    </div>
                    <div class="col-lg-4 col-md-6 col-sm-12">
                        <div class="w-auto m-auto">Descrição</div>
                        <input v-model="filtros.descricao" class=" form-control form-control-sm" type="text" name=""
                            id="">
                    </div>
                    <div class="col-lg-1 col-md-6 ">
                        <div>Tipo</div>
                        <select v-model="filtros.tipo" class="form-select-sm form-control col-sm-12"
                            aria-label="Default select example">
                            <option value="Nacional">Nacional</option>
                            <option value="Regional">Regional</option>
                            <option value="Estadual">Estadual</option>
                        </select>
                    </div>
                    <div class="col-auto mt-4 me-auto">
                        <button @click="limparFiltros" type="button"
                            class="btn btn-sm col-sm-12 btn-secondary">Limpar</button>
                    </div>
                    <div class="col-auto ms-auto mt-4">
                        <!-- Button abrir modal -->
                        <button @click="abrirTelaAddFeriado" type="button" class="btn btn-sm btn-primary col-sm-12">
                            Adicionar
                        </button>
                    </div>
                </div>
                <div class="table-responsive mt-3" style="max-height: 68vh; overflow-y:auto;">
                    <table class="table mb-0 table-striped table-sm">
                        <thead>
                            <tr>
                                <th>id</th>
                                <th @click="trocarOrdenacao">Descrição
                                    <i :class="ordenCres ? 'bi bi-chevron-compact-up' : 'bi bi-chevron-compact-down'">
                                    </i>
                                </th>
                                <th>Tipo</th>
                                <th @click="trocarOrdenacao">Data
                                    <i :class="ordenCres ? 'bi bi-chevron-compact-up' : 'bi-chevron-compact-down'">
                                    </i>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="feriado in feriadosFiltrados" :key="feriado.feriadoId">
                                <td>{{ feriado.feriadoId }}</td>
                                <td>{{ feriado.descricaoFeriado }}</td>
                                <td>{{ feriado.feriadoTipo }}</td>
                                <td>{{ formatarDataParaExibir(feriado.feriadoData) }}</td>
                                <td class="col-lg-1">
                                    <button @click="abrirModalEdicao(feriado)"
                                        class="btn btn-sm btn-outline-primary me-1">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button @click="abrirModalExclusao(feriado)" class="btn btn-sm btn-outline-danger">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <!--Modal excluir feriado-->
                <div v-if="dialogExcluir" class="modal fade show modal-lg" style="display: block;">
                    <div class="modal-dialog">
                        <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                            <div class="modal-header">
                                <h5 class="modal-title text-warning">Excluir Feriado</h5>
                                <button @click="dialogExcluir = false" type="button" class="btn btn-close"
                                    aria-label="Close"></button>
                            </div>
                            <div class="modal-body">
                                <div class="text-white text-center">
                                    Deseja Excluir o Feriado: "{{ feriadoSelecionado?.descricaoFeriado }}"?
                                </div>
                            </div>
                            <div class="modal-footer">
                                <div class="d-flex justify-content-between w-100">
                                    <button @click="confirmarExclusao" type="button"
                                        class="btn btn-danger">Excluir</button>
                                    <button @click="dialogExcluir = false" type="button"
                                        class="btn btn-secondary">Cancelar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!--Modal editar feriado-->
                <form @submit.prevent="salvarEdicao">
                    <div v-if="mostrarModalEditar" class="modal fade show modal-lg" style="display: block;">
                        <div class="modal-dialog">
                            <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                                <div class="modal-header">
                                    <h5 class="modal-title text-light">Editar Feriado</h5>
                                    <button @click="fecharModalEditarFeriado" type="button" class="btn btn-close"
                                        aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <div class="col-lg-4 col-md-6 col-sm-12">
                                        <div class="w-auto m-auto text-light">Descrição</div>
                                        <input v-model="formEdicao.descricaoFeriado"
                                            class="form-control form-control-sm" type="text" name="" id="">
                                    </div>
                                    <div class="col-lg-4 col-md-6 ">
                                        <div class="text-light">Tipo</div>
                                        <select v-model="formEdicao.feriadoTipo"
                                            class="form-control form-select-sm col-sm-12">
                                            <option value="Nacional">Nacional</option>
                                            <option value="Regional">Regional</option>
                                            <option value="Estadual">Estadual</option>
                                        </select>
                                    </div>
                                    <div class="col-lg-4 col-md-6 ">
                                        <div class="m-auto text-light">Date</div>
                                        <input v-model="formEdicao.feriadoData" class="col-sm-12" type="date" name=""
                                            id="">
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <div class="d-flex justify-content-between w-100">
                                        <button @click="salvarEdicao"
                                            :disabled="!formEdicao.descricaoFeriado?.trim() || !formEdicao.feriadoData"
                                            type="button" class="btn btn-primary ">Salvar</button>
                                        <button @click="fecharModalEditarFeriado" type="button"
                                            class="btn btn-primary">Fechar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
                <!-- Modal adicionar Feriado-->
                <form @submit.prevent="adicionarFeriado">
                    <div v-if="telaAddFeriado" class="modal fade show modal-lg" style="display: block;">
                        <div v-if="temErro" class="modal-lock">
                        </div>
                        <div class="modal-dialog">
                            <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                                <div class="modal-header">
                                    <h5 class="modal-title text-light">Adicionar Feriado</h5>
                                    <button @click="fecharTelaAddFeriado" type="button" class="btn-close"
                                        aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <div class="col-lg-4 col-md-6 col-sm-12">
                                        <div class="w-auto m-auto text-light">Descrição</div>
                                        <input v-model="novoFeriado.descricaoFeriado"
                                            class="form-control form-control-sm" type="text" name="" id="">
                                    </div>
                                    <div class="col-lg-4 col-md-6 ">
                                        <div class="text-light">Tipo</div>
                                        <select v-model="novoFeriado.feriadoTipo"
                                            class="form-control form-select-sm col-sm-12">
                                            <option value="Nacional">Nacional</option>
                                            <option value="Regional">Regional</option>
                                            <option value="Estadual">Estadual</option>
                                        </select>
                                    </div>
                                    <div class="col-lg-4 col-md-6 ">
                                        <div class="m-auto text-light">Date</div>
                                        <input v-model="novoFeriado.feriadoData" class="col-sm-12" type="date" name=""
                                            id="">
                                    </div>
                                </div>
                                <div class="modal-footer">
                                    <div class="d-flex justify-content-between w-100">
                                        <button @keyup.enter="adicionarFeriado" @click="adicionarFeriado"
                                            :disabled="!novoFeriado.descricaoFeriado?.trim() || !novoFeriado.feriadoData"
                                            type="button" class="btn btn-primary ">Adicionar</button>
                                        <button @click="fecharTelaAddFeriado" type="button"
                                            class="btn btn-primary">Fechar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <div class="card-footer bg-transparent border-secondary d-flex justify-content-between align-items-center">
                <div class="text-primary fw-bolder">{{ feriadosFiltrados.length }} Registros</div>
                <button @click="fecharTelaFeriados" class="btn btn-sm btn-primary">Fechar <i
                        class="bi bi-x"></i></button>
            </div>
        </div>
    </div>
</template>
