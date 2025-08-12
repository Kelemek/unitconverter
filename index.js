/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const convertBtn = document.getElementById("convert-btn")
const convertInput = document.getElementById("convert-input")
let length = document.getElementById("length-p")
let volume = document.getElementById("volume-p")
let mass = document.getElementById("mass-p")

convertBtn.addEventListener("click", function() {
    const inputNum = Number(convertInput.value)
    length.innerHTML = `${inputNum} meters = ${(inputNum * 3.281).toFixed(3)} feet
                     | ${inputNum} feet = ${(inputNum / 3.281).toFixed(3)} meters`
    volume.innerHTML = `${inputNum} liters = ${(inputNum * 0.264).toFixed(3)} gallons
                     | ${inputNum} gallons = ${(inputNum / 0.264).toFixed(3)} liters`
    mass.innerHTML   = `${inputNum} kilos = ${(inputNum * 2.204).toFixed(3)} pounds
                     | ${inputNum} pounds = ${(inputNum / 2.204).toFixed(3)} kilos`
})