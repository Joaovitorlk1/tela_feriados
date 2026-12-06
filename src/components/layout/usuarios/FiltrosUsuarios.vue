<script setup>
</script>
<template>
    <div class="row">
        <div class="col-lg-2 col-md-6">
            <div class="m-auto">Nascimento de</div>
            <input class="col-sm-12 form-control-sm form-control" type="date" name="" id="">
        </div>
        <div class="col-lg-2 col-md-6">
            <div class="m-auto">Nascimento até</div>
            <input class="form-control-sm form-control col-sm-12" type="date" name="" id="">
        </div>
        <div class="col-lg-4 col-md-6 col-sm-12">
            <div class="w-auto m-auto">Nome</div>
            <input class="form-control form-control-sm" type="text" name="" id="">
        </div>
        <div class="col-lg-1 col-md-6">
            <div>Sexo</div>
            <select class="form-select-sm form-control col-sm-12" aria-label="Default select example">
                <option value="">Todos</option>
                <option value="masc">Masculino</option>
                <option value="fem">Feminino</option>
            </select>
        </div>
        <div class="col-auto mt-4 me-auto">
            <button type="button" class="btn btn-sm col-sm-12 btn-secondary">Limpar</button>
        </div>
        <div class="col-auto ms-auto mt-4">
            <button type="button" class="btn btn-sm btn-danger col-sm-12">
                Remover Usuário
            </button>
        </div>
    </div>
</template>