<script setup>
defineProps({
    totalRegistros: {
        type: Number,
        default: 0
    }
})
defineEmits(['fechar'])
</script>
<template>
    <div class="card shadow-sm flex-grow-1 my-2 d-flex flex-column border-3 shadow-lg">
        <div class="row ps-2 card-header card-cabecalho bg-secondary-subtle m-0 align-items-center">
            <div class="col fw-bolder">Cadastro de Feriados</div>
            <div @click="$emit('fechar')" class="col-auto btn-close me-2 cursor-pointer"></div>
        </div>

        <div class="card-body">
            <slot></slot>
        </div>
        <div class="card-footer bg-secondary-subtle d-flex justify-content-between align-items-center">
            <div class="text-primary fw-bolder">{{ totalRegistros }} Registros</div>
            <button @click="$emit('fechar')" class="btn btn-sm btn-primary">Fechar <i class="bi bi-x"></i></button>
        </div>
    </div>
</template>

<style scoped></style>