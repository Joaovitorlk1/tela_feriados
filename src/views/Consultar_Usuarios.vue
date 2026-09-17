<script setup>
import { STORAGE_KEYS } from '@/constants/const';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter()
function telaFeriados(){
    router.push('/feriados')
}
function carregarUsuariosStorage(){
    const usuariosSalvos =  localStorage.getItem(STORAGE_KEYS.USUARIOS)
    usuariosSalvos ? JSON.parse(usuariosSalvos) : []
}
onMounted(()=>{
    carregarUsuariosStorage()
})
</script>
<template>
    <div class=" container-xxl card border-secondary mb-3 mt-3" style="position:relative; z-index: 1100;">
        <div class="card-header bg-secondary-subtle row">
            <div class="border-success col-auto">Consultar Usuários</div>
            <div @click="telaFeriados" class="col-auto ms-auto"><button class="btn btn-sm btn-secondary">Voltar Para Feriados</button></div>
        </div>
        <div class="card-body">
            <div class="row">
                <div class="col-lg-2 col-md-6 ">
                    <div class="m-auto">Nascimento-de</div>
                    <input class="col-sm-12 form-control-sm form-control" type="date" name="" id="">
                </div>
                <div class="col-lg-2 col-md-6 ">
                    <div class="m-auto">Nascimento-até</div>
                    <input class="form-control-sm form-control col-sm-12" type="date" name="" id="">
                </div>
                <div class="col-lg-4 col-md-6 col-sm-12">
                    <div class="w-auto m-auto">Nome</div>
                    <input class=" form-control form-control-sm" type="text" name="" id="">
                </div>
                <div class="col-lg-1 col-md-6 ">
                    <div>Sexo</div>
                    <select class="form-select-sm form-control col-sm-12" aria-label="Default select example">
                        <option value="Regional">Masculino</option>
                        <option value="Estadual">Feminino</option>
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
            <div class="table-responsive mt-3" style="max-height: 68vh; overflow-y:auto;">
                <table class="table mb-0 table-striped table-sm">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th class="text-center">Nome</th>
                            <th>Sexo</th>
                            <th>Nascimento</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td></td>
                            <td class="text-center"></td>
                            <td></td>
                            <td></td>
                            <td class="col-lg-1">
                                <button class="btn btn-sm btn-outline-primary me-1">
                                    <i class="bi bi-pencil"></i>
                                </button>
                                <button class="btn btn-sm btn-outline-danger">
                                    <i class="bi bi-trash"></i>
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>