import dayjs from "dayjs"

const periodMornig = document.getElementById("morning")
const periodAfternoon = document.getElementById("afternoon")
const periodnigth = document.getElementById("nigth")

export function scheduleShow ({ dailySchedules }) {
  try {
    periodMornig.innerHTML = ""
    periodAfternoon.innerHTML = ""
    periodnigth.innerHTML = ""

    dailySchedules.forEach((schedule) => {
      const scheduling = document.createElement("div")
      const hour = document.createElement("h5")
      const item = document.createElement("div")
      const namePet = document.createElement("h5")
      const nameResp = document.createElement("h6")
      const desc = document.createElement("h6")
      const remove = document.createElement("span")

      scheduling.setAttribute("data-id", schedule.id)
      const hourValue = dayjs(schedule.dataHora).hour() 
      hour.textContent = dayjs(schedule.dataHora).format("HH:mm")
      namePet.textContent = schedule.nomePet
      nameResp.textContent = `/ ${schedule.nomeTutor}`
      desc.textContent = schedule.descricao
      remove.textContent = "Remover agendamento"

      scheduling.classList.add("scheduling")
      item.classList.add("info")

      item.append(namePet, nameResp)
      scheduling.append(hour, item, desc, remove)


      if(hourValue <= 12){
        periodMornig.appendChild(scheduling)
      } else if (hourValue > 12 && hourValue <= 18) {
        periodAfternoon.appendChild(scheduling)
      } else {
        periodnigth.appendChild(scheduling)
      }
    })

  } catch (error) {
    console.log(error)
    alert("Não foi possivel exibir os agendamentos fora")
    
  }
}