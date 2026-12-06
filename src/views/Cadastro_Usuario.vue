<script setup lang="ts">
import { reactive, } from 'vue';
import { useRouter } from 'vue-router';
import * as services from '@/services/UsuariosApi';
import { useToast } from 'vue-toastification';
import axios from 'axios';


const router = useRouter()
const toast = useToast()

//Array para Armazenar novos Usuários Cadastrados
const novoUsuario = reactive({
    id: "",
    nome: "",
    email: "",
    senha: "",
    confirmacaoSenha: "",
    nascimento: "",
    sexo: "",
})
// Validações do cadastro de Usuário
function validarCadastro() {
    let temErro = false
    //Nome:
    if (!novoUsuario.nome?.trim()) {
        toast.error("Nome é obrigatório")
        temErro = true
    }
    if (novoUsuario.nome.length < 4) {
        toast.error("Nome precisa ter mais de 4 carácteres")
        temErro = true
    }
    //Email:
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!novoUsuario.email?.trim()) {
        toast.error("Email é obrigatório")
        temErro = true
    } else if (!padraoEmail.test(novoUsuario.email)) {
        toast.error("Digite um email válido")
        temErro = true
    }
    //Senha
    if (!novoUsuario.senha?.trim()) {
        toast.error("Senha é obrigatória")
        temErro = true
    }
    if (novoUsuario.senha !== novoUsuario.confirmacaoSenha) {
        toast.error("As Senhas não Coincidem")
        temErro = true
    }
    if (novoUsuario.senha.length < 8) {
        toast.error("A Senha precisa de pelo menos 8 carácteres")
        temErro = true
    }
    //Data de Nascimento:
    if (!novoUsuario.nascimento?.trim()) {
        toast.error("Data de Nascimento é obrigatória")
        temErro = true
    }
    // Sexo:
    if (!novoUsuario.sexo) {
        toast.error("Sexo é obrigatório")
        temErro = true
    }
    //Returno ao terminar a função : 
    return !temErro
}

async function adicionarUsuario() {
    if (!validarCadastro()) return

    try {
        await services.cadastrarUsuario({
            nome: novoUsuario.nome.trim(),
            email: novoUsuario.email.trim().toLowerCase(),
            senha: novoUsuario.senha,
            nascimento: novoUsuario.nascimento,
            sexo: novoUsuario.sexo
        })

        toast.success('Usuário Cadastrado com sucesso!')
        router.push('/')

    } catch (error) {
        if (axios.isAxiosError(error) && error.response?.data?.mensagem) {
            toast.error(error.response.data.mensagem)
        }
        else {
                toast.error('Erro ao cadastrar usuário, tente novamente!')
            }
        }
    }
</script>

<template>
    <link rel="stylesheet" href="/dist/css/style.css">
    <div class="vh-100 bg-secondary d-flex align-content-center align-items-center ">
        <div class="card-cadastro row card-lg rounded-4 m-auto bg-secondary-subtle shadow-lg ">
            <div class="row m-auto">
                <h1 class="col-auto m-auto mb-3 fst-italic fw-bolder mt-3">
                    <div>Cadastrar Usuário</div>
                </h1>
            </div>
            <form class="" @submit.prevent="adicionarUsuario">
                <div class="row">
                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.nome" placeholder="Digite seu Nome" type="text"
                            class="form-control form-control-sm" id="txt-name">
                    </div>
                    <div class="m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.email" placeholder="Digite seu Email" type="email"
                            class="form-control form-control-sm" id="txt-email">
                    </div>
                </div>

                <div class="row">
                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.senha" placeholder="Digite sua Senha" type="password"
                            class="form-control form-control-sm" id="txt-senha">
                    </div>
                    <div class="m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.confirmacaoSenha" placeholder="Confirme sua Senha" type="password"
                            class="form-control form-control-sm" id="txt-senha">
                    </div>
                </div>

                <div class="row">

                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.nascimento" type="date" class="form-control form-control-sm"
                            id="input-date">
                    </div>

                    <div class="m-auto col-lg-5 mb-3">
                        <select class="form-control form-select form-select-sm" v-model="novoUsuario.sexo"
                            placeholder="sexo">
                            <option selected value="masc"> Sexo / Masculino </option>
                            <option value="fem">Sexo / Feminino</option>
                        </select>
                    </div>
                </div>

                <div class="col-lg-3 m-auto d-flex justify-content-center mb-3 mt-3">
                    <button class="btn btn-lg btn-primary">Cadastrar</button>
                </div>
            </form>
        </div>
    </div>
</template>