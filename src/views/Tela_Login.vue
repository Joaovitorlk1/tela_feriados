<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import * as services from '@/services/UsuariosApi'
import axios from 'axios'

const router = useRouter()
const toast = useToast()

const controle = reactive({
  filtros: {
    email: '',
    senha: '',
  },
  dados: {} as services.Usuario,
})

// Agora valida apenas se o usuário preencheu os campos
function validarLogin(): boolean {
  if (!controle.filtros.email.trim()) {
    toast.error('Digite seu email')
    return false
  }
  if (!controle.filtros.senha.trim()) {
    toast.error('Digite sua senha')
    return false
  }
  return true
}

// Agora é async porque vai conversar com o backend
async function fazerlogin() {
  if (!validarLogin()) return

  try {
    // Envia para o backend e guarda os dados retornados em controle.dados
    controle.dados = await services.login({
      email: controle.filtros.email.trim().toLowerCase(),
      senha: controle.filtros.senha.trim(),
    })

    toast.success(`Login realizado! Bem-vindo, ${controle.dados.nome}!`)
    router.push('/feriados')
  } catch (erro) {
    // Se o backend respondeu 401 (usuário ou senha errados), cai aqui:
    if (axios.isAxiosError(erro) && erro.response?.data?.mensagem) {
      toast.error(erro.response.data.mensagem)
    } else {
      toast.error('Erro ao conectar com o servidor')
    }
  }
}

function telaCadastro() {
  router.push('/cadastroUsuario')
}
</script>

<template>
  <div class="vh-100 bg-secondary d-flex align-content-center align-items-center">
    <div class="card-login row card-lg rounded-4 m-auto bg-secondary-subtle shadow-lg">
      <div class="row m-auto">
        <h1 class="col-auto m-auto mb-3 fst-italic fw-bolder mt-3">
          <div>Login Feriados</div>
        </h1>
      </div>
      <form @submit.prevent="fazerlogin">
        <div class="m-auto col-lg-11 mb-3">
          <input
            v-model="controle.filtros.email"
            placeholder="Digite seu Email"
            type="email"
            class="form-control"
            id="emailtxt"
          />
        </div>
        <div class="m-auto col-lg-11 mb-3">
          <input
            v-model="controle.filtros.senha"
            placeholder="Digite sua Senha"
            type="password"
            class="form-control"
            id="exampleInputPassword1"
          />
        </div>
        <div class="row justify-content-between">
          <div class="ms-4 col-auto mb-3 form-check">
            <input type="checkbox" class="form-check-input" id="txt-check" />
            <label class="form-check-label">Lembrar Minha Senha</label>
          </div>
          <div class="col-auto me-4">
            <label>
              <a @click="telaCadastro" class="link-underline-opacity-100-hover">
                Sem usuário? Cadastre-se
              </a>
            </label>
          </div>
        </div>
        <div class="col-lg-3 m-auto d-flex justify-content-center mt-3 mb-3">
          <button class="btn btn-lg btn-primary">Entrar</button>
        </div>
      </form>
    </div>
  </div>
</template>