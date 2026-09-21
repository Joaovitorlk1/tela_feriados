<script setup>
// - aberto: O Pai vai mandar true/false para dizer se a janela deve aparecer.
// - feriado: O Pai vai mandar o objeto inteiro do feriado para conseguirmos ler o nome dele.
defineProps({
    aberto: Boolean,
    feriado: Object,
})
defineEmits(['fechar', 'confirmar'])
</script>
<template>
    <div v-if="aberto" class="modal fade show modal-lg" style="display: block;">
        <div class="modal-dialog">
            <div class="modal-content" style="background-color: midnightblue; opacity: 90%;">
                <div class="modal-header">
                    <h5 class="modal-title text-warning">Excluir Feriado</h5>
                    <button @click="$emit('fechar')" type="button" class="btn btn-close" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <div class="text-white text-center">
                        Deseja Excluir o Feriado: "{{feriado?.descricaoFeriado}}"?
                    </div>
                </div>
                <div class="modal-footer">
                    <div class="d-flex justify-content-between w-100">
                        <button @click="$emit('confirmar')" type="button" class="btn btn-danger">Excluir</button>
                        <button @click="$emit('fechar')" type="button" class="btn btn-secondary">Cancelar</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>