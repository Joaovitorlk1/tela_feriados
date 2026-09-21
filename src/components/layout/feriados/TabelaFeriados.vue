<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    feriados: Array
})
defineEmits(['editar', 'excluir'])
let ordenCres = ref(true)
// Função para trocar ordenação de listagem :
function trocarOrdenacao() {
    ordenCres.value = !ordenCres.value
}
const listaExibida = computed(() => {
    // Se não ouver dados exibir lista vazia
    if (!props.feriados) return []
    // Mudar ordem dos dados
    if (!ordenCres.value) {
        return [...props.feriados].reverse()
    }
    // Por fim retornar todos dados do elemento pai
    return props.feriados
})
function formatarDataParaExibir(data) {
    if (!data || typeof data !== 'string') return ''
    const [ano, mes, dia] = data.split('-')
    if (!dia || !mes || !ano) return data
    return `${dia}/${mes}/${ano}`
}
</script>
<template>
    <div class="table-responsive mt-3" style="max-height: 68vh; overflow-y:auto; z-index: 1000;">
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
                        <i :class="ordenCres ? 'bi bi-chevron-compact-up' : 'bi bi-chevron-compact-down'">
                        </i>
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="feriado in listaExibida" :key="feriado.feriadoId">
                    <td>{{ feriado.feriadoId }}</td>
                    <td>{{ feriado.descricaoFeriado }}</td>
                    <td>{{ feriado.feriadoTipo }}</td>
                    <td>{{ formatarDataParaExibir(feriado.feriadoData) }}</td>
                    <td class="col-lg-1">
                        <button @click="$emit('editar', feriado)" class="btn btn-sm btn-outline-primary me-1">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button @click="$emit('excluir', feriado)" class="btn btn-sm btn-outline-danger">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>