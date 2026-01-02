import dayjs from "dayjs"

import { scheduleNew } from "./services/schedule-new.js"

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
      id,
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

    
  } catch (error) {
    alert("Não foi possivel realizar o agendamento")
    console.log(error)
  }
  
}