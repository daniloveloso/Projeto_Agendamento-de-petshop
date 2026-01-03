import { apiConfig } from "../services/api-config.js";

export async function scheduleDelete({ id }){
  try {
    await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
      method: "DELETE"
    })

    alert("Agendamento deletado com sucesso")
  } catch (error) {
    console.log(error)
    alert("Não foi possivel deletar o agendamento, tente novamente mais tarde")
  }

}