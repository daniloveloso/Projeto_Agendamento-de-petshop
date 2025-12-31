const novo = document.getElementById("novoAgendamento")

const transparency = document.getElementById("transparency")
const modal = document.getElementById("modal")


novo.addEventListener("click", () =>{
  transparency.classList.remove("disable")
  modal.classList.remove("disable")
})