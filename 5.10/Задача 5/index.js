
let ageUser = prompt("Введите ваш возраст");
let age = Number(ageUser);


if (isNaN(age) || age == 0) {
    alert("Ваш возраст не число!");
} else {

    if (age < 18) {
        alert("К сожалению, вы не можем выдать вам кредит.");
    } else if (age > 65) {
        alert("Банк не одобрит кредит лицам старше 65 лет.");
    } else {

        let maxCredit = 0;

        if (age >= 18 && age <= 21) {
            maxCredit = 50000;
        } else if (age >= 22 && age <= 35) {
            maxCredit = 400000;
        } else if (age >= 36 && age <= 65) {
            maxCredit = 1000000;
        }

        let credit = prompt(`Мы можем выдать вам максимум ${maxCredit} рублей.\nВведите сумму, кратную 1000:`);

        if (!credit || isNaN(credit) === "") {
            alert("Видимо, вам кредит не нужен. Всего доброго.");
        } else {
            credit = Number(credit);

            if (credit > maxCredit) {
                alert(`Вы запросили слишком большую сумму. Мы можем выдать максимум ${maxCredit} рублей.`);
            } else if (credit % 1000 !== 0) {
                let roundedCredit = Math.floor(credit / 1000) * 1000;
                alert(`Вы ввели сумму, не кратную 1000. Мы можем выдать ${roundedCredit} рублей.`);
            } else {
                alert("Кредит одобрен!");
            }
        }
    }
}
