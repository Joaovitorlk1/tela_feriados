<script setup>
import { ref, onMounted, computed } from 'vue';
import { useToast } from 'vue-toastification';
import NavBarPrincipal from '@/views/NavBarPrincipal.vue';
import FiltrosFeriados from '@/components/layout/feriados/FiltrosFeriados.vue';
import ModalAdicionar from '@/components/layout/feriados/ModalAdicionar.vue';
import ModalEditar from '@/components/layout/feriados/ModalEditar.vue';
import ModalExcluir from '@/components/layout/feriados/ModalExcluir.vue';
import TabelaFeriados from '@/components/layout/feriados/TabelaFeriados.vue';
import { obterTodosFeriados, editarFeriado, excluirFeriado, adicionarFeriado } from '@/services/FeriadosApi';
import CardFeriados from '@/components/layout/feriados/CardFeriados.vue';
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
async function salvarEdicao(dadosEditados) {
    // conectei com o mysql
    await editarFeriado(dadosEditados.id , dadosEditados)
    const index = feriados.value.findIndex(f => f.feriadoId === dadosEditados.feriadoId)
    if (index !== -1) {
        feriados.value[index] = dadosEditados
    }
    toast.success('Feriado Editado!')
    mostrarModalEditar.value = false
}
const mostrarTela = ref(true)
const mostrarModalEditar = ref(false)

//Função para abrir modal excluir feriado: 
function abrirModalExcluir(feriado) {
    feriadoSelecionado.value = feriado
    dialogExcluir.value = true
}
// Função para excluir feriado :
async function confirmarExclusao() {
    if (!feriadoSelecionado.value) return

    await excluirFeriado(feriadoSelecionado.value.feriadoId) // chama a API 
    feriados.value = feriados.value.filter(f => f.feriadoId !== feriadoSelecionado.value.feriadoId)
    toast.success('Feriado excluido!')
    dialogExcluir.value = false
    feriadoSelecionado.value = null
}
async function adicionarFeriadoNoBanco(feriado) {
    await adicionarFeriado(feriado)
    feriados.value.push(feriado)
    telaAddFeriado.value = false
    toast.success("Feriado Adicionado!")
}
//onMounted para Carregar feriados
onMounted(async () => {
    feriados.value = await obterTodosFeriados()
});

</script>

<template>
    <div class="bg-secondary-subtle d-flex flex-column" style="min-height: 100vh;">
        <NavBarPrincipal @abrir-feriados="mostrarTela = true" />
        <!-- container-fluid com pt-5 para compensar o fixed-top da navbar e ocupar a tela toda -->
        <div v-show="mostrarTela" class="container-fluid pt-5 flex-grow-1 px-3 d-flex flex-column">
            <CardFeriados 
                titulo="Cadastro de Feriados" 
                :total-registros="feriadosFiltrados.length" 
                @fechar="mostrarTela = false">
                <FiltrosFeriados @atualizar-filtros="atualizarFiltros" @abrir="telaAddFeriado = true" />
                <TabelaFeriados :feriados="feriadosFiltrados" @editar="abrirModalEdicao" @excluir="abrirModalExcluir" />
            </CardFeriados>
        </div>
        <!-- Modais -->
        <ModalExcluir :aberto="dialogExcluir" :feriado="feriadoSelecionado" @fechar="dialogExcluir = false"
            @confirmar="confirmarExclusao" />
        <ModalAdicionar :aberto="telaAddFeriado" @fechar="telaAddFeriado = false" @adicionar="adicionarFeriadoNoBanco"
            :todo-os-feriados="feriados" />
        <ModalEditar :aberto="mostrarModalEditar" :feriado="feriadoSelecionado" @fechar="mostrarModalEditar = false"
            @salvar="salvarEdicao" />
    </div>
</template>
