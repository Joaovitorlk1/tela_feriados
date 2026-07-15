<script setup>
import { useRouter, } from 'vue-router';
import usuarios, { obterTodosUsuarios } from '@/services/UsersApi.js';
import { onMounted, ref } from 'vue'

const router = useRouter()
const email = ref('')
const senha = ref('')
onMounted(() => {
    usuarios.value = obterTodosUsuarios()
})
function validarLogin() {
    const erros = []
    if (!usuarios.value || usuarios.value.length === 0) {
        erros.push("Cadastre-se Antes de entrar")
    }
    // Aqui usei o metodo .find , para buscar um elemento especifico na array usuarios : email / senha 
    const usuarioEncontrado = usuarios.value.find(
        usuario =>
            usuario.usuarioEmail === email.value.trim().toLowerCase() && usuario.usuarioSenha.trim() === senha.value.trim().toLowerCase()
    )
    if (!usuarioEncontrado) {
        erros.push("Usuario ou Senha inválidos")
    }
    // Retorno da função : caso tenha erros mostrar / caso n tenha continue!
    return {
        valido: erros.length === 0,
        erros: erros
    }
}
//Função Para ir para tela de feriados
function fazerlogin() {
    const validacao = validarLogin()
    if (!validacao.valido) {
        alert(validacao.erros.join("\n"))
        return
    }
    router.push('/feriados')
}
// Função para ir para tela de cadastro
function cadastroUsuario() {
    router.push('/cadastroUsuario')
}
</script>

<template>
    <link rel="stylesheet" href="/dist/css/style.css">
    <div class="vh-100 bg-primary-subtle d-flex align-content-center align-items-center ">
        <div class="card-login row card-lg rounded-4 m-auto bg-secondary-subtle shadow-lg ">
            <div class="row m-auto">
                <h1 class="col-auto m-auto mb-3 fst-italic fw-bolder mt-3">
                    <div>Login Feriados</div>
                </h1>
            </div>
            <form class="" @submit.prevent="fazerlogin">
                <div class=" m-auto col-lg-11 mb-3">
                    <input v-model="email" placeholder="Digite seu Email" type="email" class="form-control"
                        id="emailtxt">
                </div>
                <div class="m-auto col-lg-11 mb-3">
                    <input v-model="senha" placeholder="Digite sua Senha" type="password" class="form-control"
                        id="exampleInputPassword1">
                </div>
                <div class="row justify-content-between">
                    <div class="ms-4 col-auto mb-3 form-check">
                        <input type="checkbox" class="form-check-input" id="txt-check">
                        <label class="form-check-label ">Lembrar Minha Senha</label>
                    </div>
                    <div class="col-auto me-4">
                        <label>
                            <a class="link-underline-opacity-100-hover" @click="cadastroUsuario">Sem
                                usuário?Cadastre-se</a>
                        </label>
                    </div>
                </div>
                <div class="col-lg-3 m-auto d-flex justify-content-center mt-3 mb-3">
                    <button type="submit" class="btn btn-lg btn-primary">Entrar</button>
                </div>
            </form>
        </div>
    </div>
</template>