<script setup>
import { ref, onMounted, computed } from 'vue';
import { STORAGE_KEYS } from '@/constants/const.js';
import { useToast } from 'vue-toastification';
import NavBarPrincipal from '@/components/layout/feriados/NavBarPrincipal.vue';
import FiltrosFeriados from '@/components/layout/feriados/FiltrosFeriados.vue';
import ModalAdicionar from '@/components/layout/feriados/ModalAdicionar.vue';
import ModalEditar from '@/components/layout/feriados/ModalEditar.vue';
import ModalExcluir from '@/components/layout/feriados/ModalExcluir.vue';
import TabelaFeriados from '@/components/layout/feriados/TabelaFeriados.vue';

const toast = useToast()
// Array que irá guardar os feriados:
const feriados = ref([]);
// Constante que irá iniciar quando um usuário clicar em editar feriado:
const feriadoSelecionado = ref(null)
// Diálogo de exclusão do feriado:
const dialogExcluir = ref(false)
//Dialógo de adicionar feriado:
const telaAddFeriado = ref(false)
// Computed para carregar os filtros: 
const feriadosFiltrados = computed(() => {
    let filtrados = feriados.value 

    if (filtrosAtuais.value.dataInicial) {
        filtrados = filtrados.filter(f => f.feriadoData >= filtrosAtuais.value.dataInicial)
    }
    if (filtrosAtuais.value.dataFinal) {
        filtrados = filtrados.filter(f => f.feriadoData <= filtrosAtuais.value.dataFinal)
    }
    if (filtrosAtuais.value.descricao) {
        const desc = filtrosAtuais.value.descricao.toLowerCase()
        filtrados = filtrados.filter(f => f.descricaoFeriado.toLowerCase().includes(desc))
    }
    if (filtrosAtuais.value.tipo && filtrosAtuais.value.tipo !== 'Nacional') {
        filtrados = filtrados.filter(f => f.feriadoTipo === filtrosAtuais.value.tipo)
    }

    return filtrados
})
const filtrosAtuais = ref({
    dataInicial: "",
    dataFinal: "",
    descricao: "",
    tipo: "Nacional",
})
function atualizarFiltros(novosFiltros) {
    filtrosAtuais.value = novosFiltros
}
// Assim que o modal editar é 'aberto', copio os valores do array original
function abrirModalEdicao(feriado) {
    feriadoSelecionado.value = feriado
        mostrarModalEditar.value = true
}
// Salvar a edição do feriado
function salvarEdicao(dadosEditados) {
    const index = feriados.value.findIndex(f => f.feriadoId === dadosEditados.feriadoId)
    if (index !== -1) {
        feriados.value[index] = dadosEditados
    }
    salvarFeriadosStorage()
    mostrarModalEditar.value = false
}
const mostrarTela = ref(true)
const mostrarModalEditar = ref(false)

// Função para excluir feriado :
function excluirFeriado(feriado) {
    if (!feriado?.feriadoId) return

    feriados.value = feriados.value.filter(item => item.feriadoId !== feriado.feriadoId)
    salvarFeriadosStorage()
}
//Função para abrir modal excluir feriado: 
function abrirModalExcluir(feriado) {
    feriadoSelecionado.value = feriado
    dialogExcluir.value = true
}
function confirmarExclusao() {
    if (!feriadoSelecionado.value) return
    excluirFeriado(feriadoSelecionado.value)
    dialogExcluir.value = false
    feriadoSelecionado.value = null
}
// Função auxiliar para Salvar no LocalStorage
function salvarFeriadosStorage() {
    localStorage.setItem(STORAGE_KEYS.FERIADOS, JSON.stringify(feriados.value))
}
function adicionarFeriado(feriado) {
    feriados.value.push(feriado)
    salvarFeriadosStorage()
    telaAddFeriado.value = false
    toast.success("Feriado Adicionado!")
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
    // Carregar do LocalStorage :
    feriados.value = (feriadosSalvosnoStorage.length > 0
        ? feriadosSalvosnoStorage : [])
    //Por fim Salvar tudo em LocalStorage
    salvarFeriadosStorage()
});
</script>

<template>
    <div class="vh-100 bg-secondary-subtle">
        <NavBarPrincipal @abrir-feriados="mostrarTela = true" />
        <ModalExcluir :aberto="dialogExcluir" :feriado="feriadoSelecionado" @fechar="dialogExcluir = false"
            @confirmar="confirmarExclusao" />
        <ModalAdicionar :aberto="telaAddFeriado" @fechar="telaAddFeriado = false" @adicionar="adicionarFeriado" :todo-os-feriados="feriados"/>
        <ModalEditar :aberto="mostrarModalEditar" :feriado="feriadoSelecionado" @fechar="mostrarModalEditar = false"
            @salvar="salvarEdicao" />
        <div v-show="mostrarTela" class=" container-xxl card border-secondary mb-3 mt-3"
            style="position:relative; z-index: 1000;">
            <div class="card-header bg-secondary-subtle row">
                <div class="border-success row">Cadastro de feriados</div>
                <div @click="mostrarTela = false" class="btn-sm btn-close ms-auto"></div>
            </div>
            <div class="card-body">
                <!--Componente de feriados filtrados-->
                <FiltrosFeriados @atualizar-filtros="atualizarFiltros" @abrir="telaAddFeriado = true"/>
                <TabelaFeriados :feriados="feriadosFiltrados" @editar="abrirModalEdicao" @excluir="abrirModalExcluir" />
            </div>
            <div class="card-footer bg-transparent border-secondary d-flex justify-content-between align-items-center">
                <div class="text-primary fw-bolder">{{ feriadosFiltrados.length }} Registros</div>
                <button @click="mostrarTela = false" class="btn btn-sm btn-primary">Fechar <i
                        class="bi bi-x"></i></button>
            </div>
        </div>
    </div>
</template>
