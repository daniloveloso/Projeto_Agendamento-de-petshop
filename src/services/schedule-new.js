import { apiConfig } from "./api-config.js";

export async function scheduleNew ({ id, nomeTutor, nomePet, telefone, descricao, dataHora }) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules`, {
      method: "POST",
      headers: {
        "Content-type": "application/json"
      },
      body: JSON.stringify({ id, nomeTutor, nomePet, telefone, descricao, dataHora })
    })

    alert("Agendamento realizado com sucesso!")
  } catch (error) {
    console.log(error)
    alert("Não foi possivel cadastrar o agendamento, tente novamente mais tarde")
  }
}