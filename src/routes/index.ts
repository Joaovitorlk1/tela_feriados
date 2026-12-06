import { createRouter, createWebHashHistory } from 'vue-router'

import Tela_Login from '../views/Tela_Login.vue'
import Tela_Feriados from '../views/Tela_Feriados.vue'
import CadastrarUsuario from '../views/Cadastro_Usuario.vue'
import Consultar_Usuarios from '@/views/Consultar_Usuarios.vue'

const routes = [
  { path: '/', component: Tela_Login },
  { path: '/feriados', component: Tela_Feriados },
  { path: '/cadastroUsuario', component: CadastrarUsuario },
  { path: '/consultarUsuarios', component: Consultar_Usuarios}
]

export const router = createRouter({
  history: createWebHashHistory(),
  routes,
})
export default router  