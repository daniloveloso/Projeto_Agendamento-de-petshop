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

  console.log(nomeTutor.value, nomePet.value, telefone.value, descricao.value, data.value, hora.value)


  transparency.classList.add("disable")
  modal.classList.add("disable")
}