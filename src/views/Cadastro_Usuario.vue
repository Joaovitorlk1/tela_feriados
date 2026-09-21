<script setup>
import { reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { STORAGE_KEYS } from '../constants/const.js';
import usuarios, { obterTodosUsuarios } from '@/services/UsersApi.js';
import { useToast } from 'vue-toastification';

onMounted(() => {
    usuarios.value = obterTodosUsuarios()
})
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
function adicionarUsuarioStorage() {
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios.value))
}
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
    if (!novoUsuario.senha && novoUsuario.confirmacaoSenha?.trim()) {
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

function adicionarUsuario() {
    if (!validarCadastro()) return
    const Id = crypto.randomUUID().substring(0, 6)
    const userId = Id

    const [ano, mes, dia] = novoUsuario.nascimento.split('-')
    const dataFormatada = `${dia}/${mes}/${ano}`
    // Verificar se Email existe:
    const emailExiste = usuarios.value.find(u => u.email === novoUsuario.email.toLowerCase())
    if (emailExiste) {
        toast.error("Este Email já está cadastrado!")
        return
    }
    usuarios.value.push({
        id: userId,
        nome: novoUsuario.nome,
        email: novoUsuario.email.trim().toLowerCase(),
        senha: novoUsuario.senha,
        nascimento: dataFormatada,
        sexo: novoUsuario.sexo,
    })
    adicionarUsuarioStorage()
    toast.success("Cadastro Realizado com Sucesso!")
    router.push("/")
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
                        <input v-model="novoUsuario.confirmacaoSenha" placeholder="Confirme sua Senha"
                            type="password" class="form-control form-control-sm" id="txt-senha">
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