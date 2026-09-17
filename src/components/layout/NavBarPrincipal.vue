<script setup>
import { useRouter } from 'vue-router';
const router = useRouter()
// Defini um emit e dei a ele um nome que o elemento pai irá receber:
const emit = defineEmits(["abrir-feriados"])

function abrirTelaFeriados() {
    emit("abrir-feriados")
}
function consultarUsuarios() {
    router.push('/consultarUsuarios')
}
</script>
<template>
    <nav class="navbar navbar-dark bg-dark fixed-top" style="z-index: 1000;">
        <div class="container-fluid">
            <i><a @click="abrirTelaFeriados" class="text-light" style="text-decoration: none;">
                    <i class="bi bi-calendar-check me-2"></i>Abrir Tela Feriados
                </a>
            </i>
            <i class="text-light">
                <a @click="consultarUsuarios" class="text-light" style="text-decoration: none;"><i
                        class="bi bi-person ms-2"></i>Consultar
                    Usuários</a>
            </i>
        </div>
    </nav>
</template>