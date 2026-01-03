import dayjs from "dayjs"
import { apiConfig } from "./api-config.js"

export async function scheduleFetchByDay ({ date }){
  try {
    const response = await fetch(`${apiConfig.baseURL}/schedules`)

    const data = await response.json()

    const dailySchedule = data.filter(( schedule ) => dayjs(date).isSame(schedule.dataHora, "day"))

    return dailySchedule
    
  } catch (error) {
    alert("Não foi possivel buscar o agendamento da data selecionada")
    console.log(error)
  }
}