
function saveProfile(event) {

    event.preventDefault();

    let name = document.getElementById("ownerName").value;
    let email = document.getElementById("ownerEmail").value;
    let phone = document.getElementById("ownerPhone").value;
    let city = document.getElementById("ownerCity").value;

    localStorage.setItem("ownerName", name);
    localStorage.setItem("ownerEmail", email);
    localStorage.setItem("ownerPhone", phone);
    localStorage.setItem("ownerCity", city);

    alert("Profile saved successfully!");

}


function loadProfile() {

    document.getElementById("ownerName").value =
        localStorage.getItem("ownerName") || "";

    document.getElementById("ownerEmail").value =
        localStorage.getItem("ownerEmail") || "";

    document.getElementById("ownerPhone").value =
        localStorage.getItem("ownerPhone") || "";

    document.getElementById("ownerCity").value =
        localStorage.getItem("ownerCity") || "";

}

loadProfile();