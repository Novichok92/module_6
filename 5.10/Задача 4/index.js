
let nameUser = prompt("Введите свое имя");
let yearBirthUser = prompt("Введите свой год рождения");
const year = new Date().getFullYear();
let yearUser = Number(yearBirthUser);
let remains = yearUser % 10;
let lastTwoDigits = yearUser % 100;


if (isNaN(yearUser) || yearUser == 0 || nameUser == "") {
    alert("Год не число или пустое имя!");
} else {

    if (!isNaN(yearUser) && yearUser !== 0 && nameUser !== null && remains == 1 && lastTwoDigits != 11) {
        alert(`${nameUser}: ${year - yearUser} года`);
    } else
        if (!isNaN(yearUser) && yearUser !== 0 && nameUser !== null && remains == 2 && lastTwoDigits != 12) {
            alert(`${nameUser}: ${year - yearUser} года`);
        } else
            if (!isNaN(yearUser) && yearUser !== 0 && nameUser !== null && remains == 3 && lastTwoDigits != 13) {
                alert(`${nameUser}: ${year - yearUser} года`);
            } else
                if (!isNaN(yearUser) && yearUser !== 0 && nameUser !== null && remains == 4 && lastTwoDigits != 14) {
                    alert(`${nameUser}: ${year - yearUser} год`);
                } else {
                    alert(`${nameUser}: ${year - yearUser} лет`);
                }
}



