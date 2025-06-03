let word = prompt("Введите слово для проверки");

wordModified = word.toLowerCase();
wordModified = wordModified.replaceAll(" ", "");

if (wordModified.split("").reverse().join("") == wordModified) {
   alert("Слово " + word + " является палиндромом."); 
} else {
    alert("Слово " + word + " не является палиндромом.");
}

