<script setup>
import { reactive, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { STORAGE_KEYS } from '../constants/const.js';
import usuarios, { obterTodosUsuarios } from '@/services/UsersApi.js';

onMounted(() => {
    usuarios.value = obterTodosUsuarios()
})

const router = useRouter()

//Array para Armazenar novos Usuários Cadastrados
const novoUsuario = reactive({
    usuarioNome: "",
    usuarioEmail: "",
    usuarioSenha: "",
    usuarioConfirmacaoSenha: "",
    usuarioDataNasc: "",
    usuarioSexo: "",
})
function adicionarUsuarioStorage() {
    localStorage.setItem(STORAGE_KEYS.USUARIOS, JSON.stringify(usuarios.value))
}

// Validações do cadastro de Usuário
function validarCadastro() {
    const erros = []
    //Nome:
    if (!novoUsuario.usuarioNome?.trim()) {
        erros.push("Nome é obrigatório!!")
    }
    if (novoUsuario.usuarioNome.length < 4) {
        erros.push("Digite um Nome valido")
    }
    //Email:
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!novoUsuario.usuarioEmail?.trim()) {
        erros.push("Email é obrigatório")
    } else if (!padraoEmail.test(novoUsuario.usuarioEmail)) {
        erros.push("Digite um Email válido")
    }
    //Senha
    if (!novoUsuario.usuarioSenha && novoUsuario.usuarioConfirmacaoSenha?.trim()) {
        erros.push("Senha é Obrigatória")
    }
    if (novoUsuario.usuarioSenha !== novoUsuario.usuarioConfirmacaoSenha) {
        erros.push("As Senhas não coincidem")
    }
    if (novoUsuario.usuarioSenha.length < 8) {
        erros.push("Senha precisa de mais de 8 carácteres")
    }
    //Data de Nascimento:
    if (!novoUsuario.usuarioDataNasc?.trim()) {
        erros.push("Data de Nascimento é obrigatória")
    }
    // Sexo:
    if (!novoUsuario.usuarioSexo) {
        erros.push("Sexo é obrigatório")
    }
    //Returno ao terminar a função : 
    return {
        valido: erros.length === 0,
        erros: erros
    }
}
function adicionarUsuario() {
    const validacao = validarCadastro()

    if (!validacao.valido) {
        alert(validacao.erros.join("\n"))
        return
    }
    usuarios.value.push({
        usuarioNome: novoUsuario.usuarioNome,
        usuarioEmail: novoUsuario.usuarioEmail,
        usuarioSenha: novoUsuario.usuarioSenha,
        usuarioDataNasc: novoUsuario.usuarioDataNasc,
        usuarioSexo: novoUsuario.usuarioSexo,
    })
    adicionarUsuarioStorage()
    router.push('/')
}
</script>

<template>
    <link rel="stylesheet" href="/dist/css/style.css">
    <div class="vh-100 bg-primary-subtle d-flex align-content-center align-items-center ">
        <div class="card-cadastro row card-lg rounded-4 m-auto bg-secondary-subtle shadow-lg ">
            <div class="row m-auto">
                <h1 class="col-auto m-auto mb-3 fst-italic fw-bolder mt-3">
                    <div>Cadastrar Usuário </div>
                </h1>
            </div>
            <form class="" @submit.prevent="cadastrarUsuario">
                <div class="row">
                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioNome" placeholder="Digite seu Nome Completo" type="text"
                            class="form-control form-control-sm" id="txt-name">
                    </div>
                    <div class="m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioEmail" placeholder="Digite seu Email" type="email"
                            class="form-control form-control-sm" id="txt-email">
                    </div>
                </div>

                <div class="row">
                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioSenha" placeholder="Digite sua Senha" type="password"
                            class="form-control form-control-sm" id="txt-senha">
                    </div>
                    <div class="m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioConfirmacaoSenha" placeholder="Confirme sua Senha"
                            type="password" class="form-control form-control-sm" id="txt-senha">
                    </div>
                </div>

                <div class="row">

                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioDataNasc" type="date" class="form-control form-control-sm"
                            id="input-date">
                    </div>

                    <div class="m-auto col-lg-5 mb-3">
                        <select class="form-control form-select form-select-sm" v-model="novoUsuario.usuarioSexo"
                            placeholder="sexo">
                            <option selected value="masc"> Sexo / Masculino </option>
                            <option value="fem">Sexo / Feminino</option>
                        </select>
                    </div>
                </div>

                <div class="col-lg-3 m-auto d-flex justify-content-center mb-3 mt-3">
                    <button type="submit" class="btn btn-lg btn-primary" @click="adicionarUsuario">Cadastrar</button>
                </div>
            </form>
        </div>
    </div>
</template>