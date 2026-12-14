const API_URL = "https://jsonplaceholder.typicode.com/users";
const statusText = document.querySelector(".status");
const userList = document.querySelector("#user-list");
const reloadBt = document.querySelector("#reload");

function userCard(user) {
    const card = document.createElement("div");
    card.classList.add("card");
    const name = document.createElement("h3");
    name.textContent = user.name;
    const mail = document.createElement("p");
    mail.textContent = user.email;
    const city = document.createElement("p");
    city.textContent = user.address.city;
    const company = document.createElement("p");
    company.textContent = user.company.name;
    card.append(name, mail, city, company);
    card.addEventListener("mouseover", function () {
        card.classList.add("highlight");
        
    });
    card.addEventListener("mouseout", function () {
        card.classList.remove("highlight");
        
    });
    return card;
}

async function loadUser() {
    statusText.textContent = "Loading...,";
    userList.textContent = "";
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Error: " + response.status);
        }
        const users = await response.json();
        for (const user of users) {
            userList.append(userCard(user));
        }
        statusText.textContent = "Found " + users.length + " People";
    } catch (error) {
        console.log(error.message);
        statusText.textContent = "Cannot load. Please retry";
    }
}

reloadBt.addEventListener("click", loadUser);
loadUser();