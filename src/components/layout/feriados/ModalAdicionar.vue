<script setup>
import { reactive } from 'vue';
import { useToast } from 'vue-toastification';
import feriadosOficiais from '@/data/feriados_oficiais.json'
const toast = useToast()
const props = defineProps({
    aberto: Boolean,
    todoOsFeriados: Array, // essa props irá receber os feriados do elemento pai
})
const emit = defineEmits(['fechar', 'adicionar'])
const novoFeriado = reactive({
    feriadoId: '',
    descricaoFeriado: '',
    feriadoTipo: '',
    feriadoData: ''
});
function proximoId() {
    if (props.todoOsFeriados.length === 0) {
        return 1
    }
    const listaIds = props.todoOsFeriados.map(feriado => Number(feriado.feriadoId))
    const maiorId = Math.max(...listaIds)
    return maiorId + 1
}
function submeterFeriado() {
    // o if faz a linguagem insistir na validação, caso retorne (false), o programa não roda!
    if (validarFeriado()) {
        novoFeriado.feriadoId = proximoId()
        emit('adicionar', { ...novoFeriado })
        novoFeriado.descricaoFeriado = ""
        novoFeriado.feriadoTipo = ""
        novoFeriado.feriadoData = ""
    }
}
const aoSairDoCampoDescricao = () => {
        const valorDigitado = novoFeriado.descricaoFeriado
    // Se não ouver valor digitado, encerrar a função:
        if (!valorDigitado) return
    // Se a descrição digitada for = a que existe no banco, preencher o resto do formulário:
    const feriadoEncontrado = feriadosOficiais.find(item => item.descricao.toLowerCase() === valorDigitado.toLowerCase())
        if (feriadoEncontrado) {
        novoFeriado.feriadoData = feriadoEncontrado.data
        novoFeriado.feriadoTipo = feriadoEncontrado.tipo 

        toast.info("Feriado encontrado e preenchido!")
    }
       }
function validarFeriado() {
    novoFeriado.descricaoFeriado = ''
    novoFeriado.feriadoData = ''
    novoFeriado.feriadoTipo = ''
    let temErro = false
    if (!novoFeriado.descricaoFeriado?.trim()) {
        toast.error("Informe a Descrição")
        temErro = true
    }
    if (!novoFeriado.feriadoTipo) {
        toast.error("Digite o tipo do Feriado")
        temErro = true
    }
    const feriadoExiste = feriadosOficiais.some(item => {
        const nomesIguais = item.descricao.toLowerCase() === novoFeriado.descricaoFeriado.toLowerCase()
        const datasIguais = item.data === novoFeriado.feriadoData
        return nomesIguais && datasIguais
    }) 
    if (feriadoExiste) {
        toast.error("Os Dados deste feriado não coincidem com registros oficiais")
        temErro = true
    }       
    if (feriadoExiste) {
        toast.error("Feriado Já existe na tabela")
        temErro = true
    }
    // Valida se o ano adicionado é menor que o ano atual?
    const anoAtual = new Date().getFullYear()
    const anoSelecionado = new Date(novoFeriado.feriadoData).getFullYear()

    if (anoSelecionado < anoAtual) {
        toast.error("Não é permitido adicionar um ano anterior ao atual")
        temErro = true
    }

    // Valida se um número foi digitado no input:
    if (/\d/.test(novoFeriado.descricaoFeriado)) {
        toast.error("Não adicione números no campo descrição")
        temErro = true
    }
    return !temErro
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
                            <input v-on:blur="aoSairDoCampoDescricao" v-model="novoFeriado.descricaoFeriado" class="form-control form-control-sm" type="text" name="" id="">
                        </div>
                        <div class="col-lg-4 col-md-6 ">
                            <div class="text-light">Tipo</div>
                            <select v-model="novoFeriado.feriadoTipo" class="form-control form-select-sm col-sm-12" id="select" name="select">
                                <option value="nacional">Nacional</option>
                                <option value="negional">Regional</option>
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