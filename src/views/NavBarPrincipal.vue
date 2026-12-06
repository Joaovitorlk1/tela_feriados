<script setup>

</script>

<template>
    <nav class="navbar navbar-dark bg-dark fixed-top" style="z-index: 100;">
        <div class="container-fluid">
            <router-link to="/feriados"  class="text-light" style="cursor: pointer; text-decoration: none;">
                <i class="bi bi-calendar-check me-2"></i>Abrir Tela Feriados
            </router-link>
            <div>
                <router-link to="/consultarUsuarios" class="text-light" style="text-decoration: none; cursor: pointer;">
                    <i class="bi bi-person ms-2"></i>Consultar Usuários
                </router-link>
                <button class="btn btn-sm btn-danger ms-2">
                    Sair <i class="bi bi-box-arrow-left"></i>
                </button>
            </div>
        </div>
    </nav>
</template>