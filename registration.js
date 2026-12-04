// Part 1: Create three pet objects using object literals

const pet1 = {
    name: "Walter",
    age: 4,
    gender: "Male",
    service: "Dog Visit",
    breed: "Labrador"
};

const pet2 = {
    name: "Tato",
    age: 2,
    gender: "Female",
    service: "Cat Visit",
    breed: "Tabby"
};

const pet3 = {
    name: "Rocky",
    age: 5,
    gender: "Male",
    service: "Dog Visit",
    breed: "German Shepherd"
};


// Part 2: Create an object constructor

function Pet(name, age, breed, gender, service) {
    this.name = name;
    this.age = age;
    this.breed = breed;
    this.gender = gender;
    this.service = service;
}


// Create three more pets using the constructor

const pet4 = new Pet("Bella", 3, "Golden Retriever", "Female", "Bath and Brush");
const pet5 = new Pet("Max", 6, "Beagle", "Male", "Nail Trim");
const pet6 = new Pet("Luna", 1, "Siamese", "Female", "Cat Grooming");


// Display the registered pets on registration.html

function displayPets() {
    const petNames = document.getElementById("petNames");

    const pets = [pet1, pet2, pet3, pet4, pet5, pet6];

    let list = "<ol>";

    pets.forEach(function(pet) {
        list += "<li>" + pet.name + "</li>";
    });

    list += "</ol>";

    petNames.innerHTML = list;
}
