
let pets = [
    {
        name: "Milo",
        breed: "Golden Retriever",
        age: 3,
        type: "Dog",
        description: "Loves long walks."
    },
    {
        name: "Luna",
        breed: "British Shorthair",
        age: 2,
        type: "Cat",
        description: "Prefers a gentle approach."
    }
];


// Display all pets

function displayPets() {

    let list = document.getElementById("petList");

    list.innerHTML = "";

    for (let i = 0; i < pets.length; i++) {

        list.innerHTML += `
            <div class="pet-card">

                <h2>${pets[i].name}</h2>

                <p>${pets[i].breed}</p>

                <p>${pets[i].age} years old - ${pets[i].type}</p>

                <p>${pets[i].description}</p>

                <hr>

                <button onclick="editPet(${i})">
                    Edit Profile
                </button>

                <button class="delete-btn" onclick="deletePet(${i})">
                    Delete
                </button>

            </div>
        `;
    }
}


// Add a new pet

function addPet() {

    let name = prompt("Enter pet name:");

    if (name == null || name.trim() == "") {
        return;
    }

    let breed = prompt("Enter breed:");
    let age = prompt("Enter age:");
    let type = prompt("Enter pet type:");
    let description = prompt("Enter a short description:");

    if (breed == null || age == null ||
        type == null || description == null) {
        return;
    }

    if (age.trim() == "" || isNaN(age) || Number(age) < 0) {
        alert("Please enter a valid age.");
        return;
    }

    pets.push({
        name: name,
        breed: breed,
        age: Number(age),
        type: type,
        description: description
    });

    displayPets();
}


// Edit an existing pet

function editPet(i) {

    let name = prompt("Edit name:", pets[i].name);
    let breed = prompt("Edit breed:", pets[i].breed);
    let age = prompt("Edit age:", pets[i].age);
    let type = prompt("Edit pet type:", pets[i].type);

    let description = prompt(
        "Edit description:", pets[i].description
    );

    if (name == null || breed == null ||
        age == null || type == null ||
        description == null) {
        return;
    }

    if (name.trim() == "" || age.trim() == "" ||
        isNaN(age) || Number(age) < 0) {
        alert("Please enter valid details.");
        return;
    }

    pets[i].name = name;
    pets[i].breed = breed;
    pets[i].age = Number(age);
    pets[i].type = type;
    pets[i].description = description;

    displayPets();
}


// Delete a pet

function deletePet(i) {

    if (confirm("Do you want to delete this pet?")) {

        pets.splice(i, 1);

        displayPets();
    }
}


// Display pets when the page opens

displayPets();
