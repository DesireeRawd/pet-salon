
// Create three pet objects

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


// Function to display pet names

function displayPets() {
    const petNames = document.getElementById("petNames");

    petNames.innerHTML = `
        <ol>
            <li>${pet1.name}</li>
            <li>${pet2.name}</li>
            <li>${pet3.name}</li>
        </ol>
    `;
}

// Call the function
displayPets();
