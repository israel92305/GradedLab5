const dropDown = document.getElementById("make-list")
const carMake = document.getElementById("car-name")
const carType = document.getElementById("car-type")
const carImg = document.getElementById("car-img")
const button = document.getElementById("guess-btn")
let Correctcounter = document.getElementById("correct")
let totalCounter = document.getElementById("total")

//variable that can be callled anywhere and keepos the name of the current selected car
let currentCarName = "" 

//counters to keep track of count
let correctCount = 0
let totalCount = 0

// The car make names are VW, BMW, Benz, Audi, Ford, and Toyota
// Adding the different cars to the array
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"]
 
// loop tyhrough the array and add the indexes of the cars
for (let i  = 0; i < carMakes.length; i++){
    // dropDown.appendChild(carMakes[i])

    //Create the car options and add their name and value to the drop down
    let options = document.createElement("option")
    options.textContent = carMakes[i]
    options.value = carMakes[i]

    dropDown.appendChild(options)
}

//predefined array for the random cars
const cars = [
    {make: "beetle", type: "sedan", image: "images/vw.jpg", carName: "VW"},
    {make: "2800 GTS", type: "sedan", image: "images/bmw.jpg", carName: "BMW"},
    {make: "300SL", type: "Sedan", image: "images/benz.jpg", carName: "Benz"},
    {make: "imperator", type: "Cars", image: "images/audi.jpg", carName: "Audi"},
    {make: "cabriolet", type: "Cars", image: "images/ford.jpg", carName: "Ford"},
    {make: "Corolla", type: "sedan", image: "images/toyota.jpg", carName: "Toyota"},
];

//function to call a random car
function randomCar(){
    // using randim to choose a randim index of the car between 0 = 5
    let randomNumber = Math.floor(Math.random() * cars.length)

    currentCarName = cars[randomNumber].carName

    carMake.textContent = cars[randomNumber].make
    carType.textContent = cars[randomNumber].type
    carImg.src = cars[randomNumber].image

    carImg.classList.remove("hidden")
    button.disabled = false
}

//when the button is clicked
button.addEventListener("click", function(){
    button.disabled = true

    let userChoice = dropDown.value
    
    //increase the total counter with each question 
    totalCount++
    if(userChoice === currentCarName){
        //increment counter if correct
        correctCount++
    }
    
    Correctcounter.textContent = correctCount
    totalCounter.textContent = totalCount

    //call the function to create a random car and also enable the button
    randomCar()
})

//Call it again because when called in the button the image cant show
randomCar()