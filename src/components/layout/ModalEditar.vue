<script setup>
import { reactive , watch } from 'vue';
// - aberto: O Pai vai mandar true/false para dizer se a janela deve aparecer.
// - feriado: O Pai vai mandar o objeto inteiro do feriado para conseguirmos ler o nome dele.
const props = defineProps({
    aberto: Boolean,
    feriado: Object,
})
const emit = defineEmits(['fechar' , 'salvar'])
const formEdicao = reactive({
    feriadoId: '',
    descricaoFeriado: '',
    feriadoTipo: '',
    feriadoData: '',
})
//O 'watch' fica de olho: Sempre que o Pai mandar um feriado novo (quando clicar no lápis),
// Por padrão, o watch só executa a função quando o dado muda.
watch(() => props.feriado, (novoFeriado) =>{
    if(novoFeriado) {
        formEdicao.feriadoId = novoFeriado.feriadoId
        formEdicao.descricaoFeriado = novoFeriado.descricaoFeriado
        formEdicao.feriadoTipo = novoFeriado.feriadoTipo
        formEdicao.feriadoData = novoFeriado.feriadoData
    }
}, {immediate : true}) //immediate faz o watch rodar logo que a tela abre

function submeterEdicao(){    
    /*if (!feriadoSelecionado.value) return
    if (index !== -1) {
        feriados.value[index] = {
            ...feriados.value[index],
            descricaoFeriado: formEdicao.descricaoFeriado,
            feriadoTipo: formEdicao.feriadoTipo,
            feriadoData: formEdicao.feriadoData
        }
        feriados.value
    }*/ 
    emit('salvar', {...formEdicao})
}
</script>
<template>
    <form @click="submeterEdicao">
        <div v-if="aberto" class="modal fade show modal-lg" style="display: block;">
            <div class="modal-dialog">
                <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                    <div class="modal-header">
                        <h5 class="modal-title text-light">Editar Feriado</h5>
                        <button @click="$emit('fechar')" type="button" class="btn btn-close"
                            aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="col-lg-4 col-md-6 col-sm-12">
                            <div class="w-auto m-auto text-light">Descrição</div>
                            <input v-model="formEdicao.descricaoFeriado" class="form-control form-control-sm"
                                type="text">
                        </div>
                        <div class="col-lg-4 col-md-6 ">
                            <div class="text-light">Tipo</div>
                            <select v-model="formEdicao.feriadoTipo" class="form-control form-select-sm col-sm-12">
                                <option value="Nacional">Nacional</option>
                                <option value="Regional">Regional</option>
                                <option value="Estadual">Estadual</option>
                            </select>
                        </div>
                        <div class="col-lg-4 col-md-6 ">
                            <div class="m-auto text-light">Date</div>
                            <input v-model="formEdicao.feriadoData" class="col-sm-12" type="date" name="" id="">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <div class="d-flex justify-content-between w-100">
                            <button  @click="$emit('salvar')"
                                :disabled="!formEdicao.descricaoFeriado?.trim() || !formEdicao.feriadoData"
                                type="button" class="btn btn-primary ">Salvar</button>
                            <button @click="$emit('fechar')" type="button"
                                class="btn btn-primary">Fechar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </form>
</template>