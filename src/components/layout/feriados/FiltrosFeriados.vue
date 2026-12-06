<script setup>
import { reactive, watch } from 'vue';
// Const que irá carregar filtros digitados pelo usuário
const filtros = reactive({
    id: "",
    dataInicial: "",
    dataFinal: "",
    descricao: "",
    tipo: "Nacional",
})
const emit = defineEmits(["atualizarFiltros" , 'abrir'])
// 3. O watch fica observando a variável 'filtros'. 
// Toda vez que o usuário digita algo, ele "grita" o evento 'atualizarFiltros' 
// entregando os valores novos para quem estiver escutando (o Pai)
watch(filtros, (novosValores) =>{
    emit("atualizarFiltros" , {...novosValores})
}, {deep : true})

function limparFiltros(){
    filtros.id = ""
    filtros.dataInicial = ""
    filtros.dataFinal = ""
    filtros.descricao = ""
    filtros.tipo = "Nacional"
} 
</script>

<template>
        <div class="row">
            <div class="col-lg-2 col-md-6 ">
                <div class="m-auto fw-bolder">Date Inicial</div>
                <input v-model="filtros.dataInicial" class="col-sm-12 form-control-sm form-control" type="date" name="dataInicial"
                    id="dataInicial">
            </div>
            <div class="col-lg-2 col-md-6 ">
                <div class="m-auto fw-bolder">Date Final</div>
                <input v-model="filtros.dataFinal" class="form-control-sm form-control col-sm-12" type="date" name="dataFinal" id="dataFinal">
            </div>
            <div class="col-lg-4 col-md-6 col-sm-12">
                <div class="w-auto m-auto fw-bolder">Descrição</div>
                <input v-model="filtros.descricao" class=" form-control form-control-sm" type="text" name="descricao" id="descricao">
            </div>
            <div class="col-lg-1 col-md-6 ">
                <div class="fw-bolder">Tipo</div>
                <select v-model="filtros.tipo" class="form-select-sm form-control col-sm-12"
                    aria-label="Default select example" id="select" name="select">
                    <option value="Nacional">Nacional</option>
                    <option value="Regional">Regional</option>
                    <option value="Estadual">Estadual</option>
                </select>
            </div>
            <div class="col-auto mt-4 me-auto">
                <button @click="limparFiltros" type="button" class="btn btn-sm col-sm-12 btn-secondary">Limpar</button>
            </div>
            <div class="col-auto ms-auto mt-4">
                <!-- Button abrir modal -->
                <button @click="$emit('abrir')" type="button" class="btn btn-sm btn-primary col-sm-12">
                    Adicionar
                </button>
            </div>
        </div>
</template>