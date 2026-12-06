<script setup>
import { buscarFeriadoPorDesc, EhFeriadoOficial } from '@/services/FeriadosApi'
import { reactive } from 'vue'
import { useToast } from 'vue-toastification'
const toast = useToast()
const novoFeriado = reactive({
    feriadoId: '',
    descricaoFeriado: '',
    feriadoTipo: '',
    feriadoData: ''
})
// 1. Função chamada quando o usuário SAI do campo Descrição (evento blur):
async function aoSairDoCampoDescricao() {
    const valorDigitado = novoFeriado.descricaoFeriado?.trim()
    if (!valorDigitado) return
    const oficial = await buscarFeriadoPorDesc(valorDigitado)
    if (oficial) {
        novoFeriado.feriadoData = oficial.data
        novoFeriado.feriadoTipo = oficial.tipo
        toast.info("Feriado encontrado e preenchido!")
    }
}
// 2. Função de validação:
function validarFeriado() {
    let temErro = false
    if (!novoFeriado.descricaoFeriado?.trim()) {
        toast.error("Informe a Descrição")
        temErro = true
    }
    if (!novoFeriado.feriadoTipo) {
        toast.error("Digite o tipo do Feriado")
        temErro = true
    }
    const anoAtual = new Date().getFullYear()
    const anoSelecionado = new Date(novoFeriado.feriadoData).getFullYear()
    if (anoSelecionado < anoAtual) {
        toast.error("Não é permitido adicionar um ano anterior ao atual")
        temErro = true
    }
    if (/\d/.test(novoFeriado.descricaoFeriado)) {
        toast.error("Não adicione números no campo descrição")
        temErro = true
    }
    return !temErro
}
// 3. Função chamada quando clica no botão "Adicionar":
async function submeterFeriado() {
    if (!validarFeriado()) return
    const ehOficial = await EhFeriadoOficial(novoFeriado.feriadoData)
    if (ehOficial) {
        toast.info("Esse feriado é oficial")
    }
    // Aqui você emite o evento para o componente pai salvar:
    // emit('adicionar', { ...novoFeriado })
}
</script>
<template>
    <form @submit.prevent>
        <div v-if="aberto" class="modal fade show modal-lg" style="display: block; z-index: 1040;">
            <div class="modal-dialog">
                <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                    <div class="modal-header">
                        <h5 class="modal-title text-light">Adicionar Feriado</h5>
                        <button @click="$emit('fechar')" type="button" class="btn-close" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="col-lg-4 col-md-6 col-sm-12">
                            <div class="w-auto m-auto text-light">Descrição</div>
                            <input v-on:blur="aoSairDoCampoDescricao" v-model="novoFeriado.descricaoFeriado"
                                class="form-control form-control-sm" type="text" name="" id="">
                        </div>
                        <div class="col-lg-4 col-md-6 ">
                            <div class="text-light">Tipo</div>
                            <select v-model="novoFeriado.feriadoTipo" class="form-control form-select-sm col-sm-12"
                                id="select" name="select">
                                <option value="nacional">Nacional</option>
                                <option value="regional">Regional</option>
                                <option value="estadual">Estadual</option>
                            </select>
                        </div>
                        <div class="col-lg-4 col-md-6 ">
                            <div class="m-auto text-light">Date</div>
                            <input v-model="novoFeriado.feriadoData" class="col-sm-12" type="date" name="" id="">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex justify-content-between w-100">
                            <button @click="submeterFeriado"
                                :disabled="!novoFeriado.descricaoFeriado?.trim() || !novoFeriado.feriadoData || !novoFeriado.feriadoTipo"
                                type="button" class="btn btn-primary ">Adicionar</button>
                            <button @click="$emit('fechar')" type="button" class="btn btn-primary">Fechar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</template>