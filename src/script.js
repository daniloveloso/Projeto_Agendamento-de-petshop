import dayjs from "dayjs"

import { scheduleNew } from "./services/schedule-new.js"
import { scheduleFetchByDay } from "./services/schedule-fetch-by-day.js"
import { scheduleShow } from "./modules/show-schedules.js"
import { scheduleDelete } from "./modules/schedules-delete.js"

const novo = document.getElementById("novoAgendamento")

const transparency = document.getElementById("transparency")
const modal = document.getElementById("modal")

const form = document.querySelector("form")

const nomeTutor = document.getElementById("tutorName")
const nomePet = document.getElementById("petname")
const telefone = document.getElementById("phone")
const descricao = document.getElementById("description")
const data = document.getElementById("date-schedule")
const hora = document.getElementById("hour-schedule")

const dataAtual = document.getElementById("date")


dataAtual.addEventListener("change", async () => {
  const dateSelected = dataAtual.value
  
  if(!dateSelected) return
  try {
    const dailySchedules = await scheduleFetchByDay({ date:dateSelected })
    scheduleShow({ dailySchedules })

  } catch (error) {
    console.log(error)
    alert("Não foi possivel exibir os agendamentos")
  }
})

dataAtual.value = dayjs().format("YYYY-MM-DD")
dataAtual.dispatchEvent(new Event("change"))



novo.addEventListener("click", () =>{
  transparency.classList.remove("disable")
  modal.classList.remove("disable")
})

form.onsubmit = async (event) => {
  event.preventDefault()

  try {
    if(data.value === "" || hora.value === ""){
      return alert("os campos de data e hora não podem estar vazias")
    }
    const dataHora = dayjs(`${data.value}T${hora.value}`)
    const id = new Date().getTime()

    await scheduleNew({
      id: id.toString(),
      nomeTutor: nomeTutor.value,
      nomePet: nomePet.value,
      telefone: telefone.value,
      descricao: descricao.value,
      dataHora
    })

    nomeTutor.value = "";
    nomePet.value = "";
    telefone.value = "";
    descricao.value = "";
    data.value = "";
    hora.value = "";
    transparency.classList.add("disable")
    modal.classList.add("disable")

    dataAtual.dispatchEvent(new Event("change"))

    
  } catch (error) {
    alert("Não foi possivel realizar o agendamento")
    console.log(error)
  }
  
}

document.addEventListener("click", async (event) => {
  const removeButton = event.target

  if (!removeButton.matches("span")) return
  if (removeButton.textContent !== "Remover agendamento") return

  const scheduling = removeButton.closest(".scheduling")
  if (!scheduling) return

  const id = scheduling.dataset.id

  await scheduleDelete({ id })

  dataAtual.dispatchEvent(new Event("change"))
})
