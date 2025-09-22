let container = document.querySelector(".container")
let img = document.querySelector(".img")
let rahynok = document.querySelector(".rahynok")
let point = 0
let tapArea = document.getElementById("tapArea")
let zmist = document.querySelector(".zmist")
// let Area = document.createElement("span")


img.onclick = function () {
    let Area = document.createElement("span")
    Area.classList.add("tap")
    zmist.prepend(Area)
    point++
    rahynok.innerHTML = "Рахунок: " + point
    if (point <= 20) {
        Area.innerHTML += "+1"
        zmist.append(Area)
        if(Area.style.bottom == "10px"){
            Area.hidden = true
        }
    }
    if (point > 20 && point <= 40) {
        img.setAttribute("src", "img/level-2.png")
        img.style.width = "256px"
        img.style.height = "256px"
        point = point + 1
        rahynok.innerHTML = "Рахунок: " + point
        Area.innerHTML += "+2"
        zmist.append(Area)
    }
    if (point > 40 && point <= 70) {
        img.setAttribute("src", "img/level-3.png")
        img.style.width = "256px"
        img.style.height = "256px"
        point = point + 2
        rahynok.innerHTML = "Рахунок: " + point
        Area.innerHTML += "+3"
        zmist.append(Area)
    }
    if (point > 70 && point <= 110) {
        img.setAttribute("src", "img/level-4.png")
        img.style.width = "256px"
        img.style.height = "256px"
        point = point + 3
        rahynok.innerHTML = "Рахунок: " + point
        Area.innerHTML += "+4"
        zmist.append(Area)
    }
    if (point > 110 && point <= 200 ) {
        img.setAttribute("src", "img/level-5.svg")
        img.style.width = "256px"
        img.style.height = "256px"
        point = point + 4
        rahynok.innerHTML = "Рахунок: " + point
        Area.innerHTML += "+5"
        zmist.append(Area)
    }
    if(point>200){
         Area.innerHTML += "Game Over!"
         
         point == 0
    }

}
