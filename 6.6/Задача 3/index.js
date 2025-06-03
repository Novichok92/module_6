let numberUser = prompt("Введите любое число");

let number = Number(numberUser);


if (!isNaN(number) && number !== 0) {
  const result = [];
  while (number >= 0) {
  result.unshift(number--);
  }
  alert(result);
} else {
  alert("Введенное число не является числом.");
}
