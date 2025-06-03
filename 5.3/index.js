
let nameUser = prompt("Введите свое имя");
let yearBirthUser = prompt("Введите свой год рождения");
const year = new Date().getFullYear();
let yearUser = Number(yearBirthUser);


if (!isNaN(yearUser) && yearUser !== 0) {
    alert(`${nameUser}: ${year - yearUser}`);
} else {
    alert("Год должен быть числом!");
}

