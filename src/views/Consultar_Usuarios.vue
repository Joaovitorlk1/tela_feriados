<script setup>

/*import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { obterTodosUsuarios } from '@/services/UsersApi';*/
import NavBarPrincipal from './NavBarPrincipal.vue';
import FiltrosUsuarios from '@/components/layout/usuarios/FiltrosUsuarios.vue';
import CardUsuarios from '@/components/layout/usuarios/CardUsuarios.vue';
import TabelaUsuarios from '@/components/layout/usuarios/TabelaUsuarios.vue';

/*const usuarios = ref([])
const router = useRouter()
function telaFeriados() {
    router.push('/feriados')
}

onMounted(async () => {
    usuarios.value = await obterTodosUsuarios()
})*/

</script>

<template>
    <div class="bg-secondary-subtle d-flex flex-column" style="min-height: 100vh;">
        <NavBarPrincipal/>
        <!-- pt-5 compensa a navbar fixa e container-fluid ocupa toda a largura -->
        <div class="container-fluid pt-5 flex-grow-1 px-3 d-flex flex-column">
            <CardUsuarios :total-registros="0">
                <FiltrosUsuarios />
                <TabelaUsuarios />
            </CardUsuarios>
        </div>
    </div>
</template>