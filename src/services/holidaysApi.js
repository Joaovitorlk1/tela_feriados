import { ref } from "vue";

const feriados = ref([
  {
    id: "",
    descricao: "",
    data: "",
    tipo: "",
  }
]);
export function obterTodosFeriados() {
  return feriados;
}
