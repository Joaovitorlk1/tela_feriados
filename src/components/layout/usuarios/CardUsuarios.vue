<script setup>
import { useRouter } from 'vue-router';

const router = useRouter()

defineProps({
    totalRegistros: {
        type: Number,
        default: 0
    }
})

defineEmits(['fechar'])

function telaFeriados() {
    router.push('/feriados')
}
</script>

<template>
    <div class="card shadow-sm flex-grow-1 my-2 d-flex flex-column border-3 shadow-lg">
        <div class="row ps-2 card-header card-cabecalho bg-secondary-subtle m-0 align-items-center">
            <div class="col-auto fw-bolder">Consultar Usuários</div>
            <div class="col-auto ms-auto">
                <button @click="telaFeriados" class="btn btn-sm btn-secondary">
                    Voltar Para Feriados
                </button>
            </div>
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