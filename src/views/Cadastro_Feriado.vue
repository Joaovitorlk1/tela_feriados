<script setup>
import { reactive, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { STORAGE_KEYS } from '../constants/const.js';
import usuarios, { obterTodosUsuarios } from '@/services/UsersApi.js';
const erros = ref([])
function fecharMsgErro(){
    erros.value = []
}
onMounted(() => {
    usuarios.value = obterTodosUsuarios()
})
const router = useRouter()
//Array para Armazenar novos Usuários Cadastrados
const novoUsuario = reactive({
    usuarioId: "",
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
    fecharMsgErro()
    //Nome:
    if (!novoUsuario.usuarioNome?.trim()) {
        erros.value.push("Nome é obrigatório!!")
        novoUsuario.usuarioNome = ""
    }
    if (novoUsuario.usuarioNome.length < 4) {
        erros.value.push("Digite um Nome valido")
        novoUsuario.usuarioNome = ""
    }
    //Email:
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!novoUsuario.usuarioEmail?.trim()) {
        erros.value.push("Email é obrigatório")
        novoUsuario.usuarioEmail = ""
    } else if (!padraoEmail.test(novoUsuario.usuarioEmail)) {
        erros.value.push("Digite um Email válido")
        novoUsuario.usuarioEmail = ""
    }
    //Senha
    if (!novoUsuario.usuarioSenha && novoUsuario.usuarioConfirmacaoSenha?.trim()) {
        erros.value.push("Senha é Obrigatória")
        novoUsuario.usuarioSenha = ""
        novoUsuario.usuarioConfirmacaoSenha = ""
    }
    if (novoUsuario.usuarioSenha !== novoUsuario.usuarioConfirmacaoSenha) {
        erros.value.push("As Senhas não coincidem")
        novoUsuario.usuarioSenha = ""
        novoUsuario.usuarioConfirmacaoSenha = ""
    }
    if (novoUsuario.usuarioSenha.length < 8) {
        erros.value.push("Senha precisa de pelo menos 8 carácteres")
        novoUsuario.usuarioSenha = ""
        novoUsuario.usuarioConfirmacaoSenha = ""
    }
    //Data de Nascimento:
    if (!novoUsuario.usuarioDataNasc?.trim()) {
        erros.value.push("Data de Nascimento é obrigatória")
        novoUsuario.usuarioDataNasc = ""
    }
    // Sexo:
    if (!novoUsuario.usuarioSexo) {
        erros.value.push("Sexo é obrigatório")
    }
    //Returno ao terminar a função : 
    return {
        valido: erros.value.length === 0,
        erros: erros.value
    }
}

function adicionarUsuario() {
    const validacao = validarCadastro()
    const senhaFormatada = novoUsuario.usuarioSenha.trim().toLowerCase()
    if (!validacao.valido) {
        return
    }
    const Id = crypto.randomUUID().substring(0, 6)
    const userId = Id

    const [ano, mes, dia] = novoUsuario.usuarioDataNasc.split('-')
    const dataFormatada = `${dia}/${mes}/${ano}`

    usuarios.value.push({
        usuarioId: userId,
        usuarioNome: novoUsuario.usuarioNome,
        usuarioEmail: novoUsuario.usuarioEmail.trim().toLowerCase(),
        usuarioSenha: senhaFormatada,
        usuarioDataNasc: dataFormatada,
        usuarioSexo: novoUsuario.usuarioSexo,
    })
    adicionarUsuarioStorage()
    router.push({
        path: '/',
        query: {
            sucesso: 'Cadastro realizado'
        }
    })
}
</script>

<template>
    <link rel="stylesheet" href="/dist/css/style.css">
    <div class="vh-100 bg-secondary d-flex align-content-center align-items-center ">
        <div v-if="erros.length" class="alert alert-danger position-fixed end-0 bottom-0 m-4">
            <div @click="fecharMsgErro" class="btn btn-close position-absolute top-0 end-0"></div>
            <ul> 
                <li v-for="erro in erros" :key="erro">{{ erro }}</li>
            </ul>
        </div>
        <div class="card-cadastro row card-lg rounded-4 m-auto bg-secondary-subtle shadow-lg ">
            <div class="row m-auto">
                <h1 class="col-auto m-auto mb-3 fst-italic fw-bolder mt-3">
                    <div>Cadastrar Usuário</div>
                </h1>
            </div>
            <form class="" @submit.prevent="adicionarUsuario">
                <div class="row">
                    <div class=" m-auto col-lg-5 mb-3">
                        <input v-model="novoUsuario.usuarioNome" placeholder="Digite seu Nome" type="text"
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
                    <button type="submit" class="btn btn-lg btn-primary">Cadastrar</button>
                </div>
            </form>
        </div>
    </div>
</template>