/*
Conversion Rates used:
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const meterToFeet = 3.281
const literToGallon = 0.264
const kiloToPound = 2.204

// Grab elements from the DOM
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const themeBtn = document.getElementById("theme-btn")

const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

// --- 1. DARK MODE TOGGLE LOGIC ---
themeBtn.addEventListener("click", function() {
    // This adds the "dark" class to the body if it's missing, or removes it if it's there!
    document.body.classList.toggle("dark")
})

// --- 2. CONVERSION LOGIC ---
convertBtn.addEventListener("click", function() {
    // Grab the number the user typed in
    let baseValue = Number(inputEl.value)
    
    // LENGTH
    let calcFeet = (baseValue * meterToFeet).toFixed(3)
    let calcMeters = (baseValue / meterToFeet).toFixed(3)
    lengthEl.textContent = `${baseValue} meters = ${calcFeet} feet | ${baseValue} feet = ${calcMeters} meters`
    
    // VOLUME
    let calcGallons = (baseValue * literToGallon).toFixed(3)
    let calcLiters = (baseValue / literToGallon).toFixed(3)
    volumeEl.textContent = `${baseValue} liters = ${calcGallons} gallons | ${baseValue} gallons = ${calcLiters} liters`
    
    // MASS
    let calcPounds = (baseValue * kiloToPound).toFixed(3)
    let calcKilos = (baseValue / kiloToPound).toFixed(3)
    massEl.textContent = `${baseValue} kilos = ${calcPounds} pounds | ${baseValue} pounds = ${calcKilos} kilos`
})