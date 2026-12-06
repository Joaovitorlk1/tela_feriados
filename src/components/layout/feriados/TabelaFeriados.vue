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
    // Mudar ordem dos dados
    if (!ordenCres.value) {
        return [...props.feriados].reverse()
    }
    // Por fim retornar todos dados do elemento pai
    return props.feriados
})

</script>
<template>   
        <div class="table-responsive table-feriados" style="max-height: 67vh; z-index: 1000;">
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
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="feriado in listaExibida" :key="feriado.feriadoId">
                        <td>{{ feriado.feriadoId }}</td>
                        <td>{{ feriado.descricaoFeriado }}</td>
                        <td>{{ feriado.feriadoTipo }}</td>
                        <td>{{ new Date(feriado.feriadoData).toLocaleDateString(pt-BR) }}</td>
                        <td class="col-lg-1">
                            <button @click="$emit('editar', feriado)" class="btn btn-sm btn-outline-primary me-1">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button @click="$emit('excluir', feriado)" class="btn btn-sm btn-outline-danger">
                                <i class="bi bi-trash"></i>
                            </button>
                        </td>
                    </tr>
                                <tr v-if="listaExibida.length === 0">
                        <td colspan="5" class="text-center text-muted py-3">Não Há Registros</td>
                    </tr>
                </tbody>
            </table>
        </div>
</template>

<style scoped>
.table-feriados{
    overflow-y: auto;   
}
</style>