console.log("🌙 Виртуальная гадалка успешно загружена!");

const siteName = "Виртуальная гадалка";
let cardsCount = 22;
let hasForm = true;

console.log("Название:", siteName, " Тип:", typeof siteName);
console.log("Количество карт:", cardsCount, "Тип:", typeof cardsCount);
console.log("Есть форма:", hasForm, " Тип:", typeof hasForm);

let stringNumber = "7";
console.log("Без Number() (склеивание строк):", stringNumber + 1);
console.log("С Number() (математическое сложение):", Number(stringNumber) + 1);

let tarotSpreads = [
    "Карты любви",
    "Завеса будущего",
    "Да или нет",
    "Расклад на желание",
    "Путь души"
];

tarotSpreads.push("Кармический узел");
tarotSpreads.pop();
let longSpreads = tarotSpreads.filter(spread => spread.length > 10);
let result = longSpreads.map(spread => spread.toUpperCase()).join(" | ");

console.log("Исходный массив:", tarotSpreads);
console.log("После фильтрации (длиннее 10 символов):", longSpreads);
console.log("Итоговая строка (заглавными):", result);

if (cardsCount > 0 && cardsCount <= 22) {
    console.log("Колода полная: " + cardsCount + " карт");
} else {
    console.log("Проверьте количество старших арканов в колоде");
}

if (!hasForm || tarotSpreads.length === 0) {
    console.log("На сайте не хватает функционала");
} else {
    console.log("Сайт полностью функционален");
}

let spreadStatus = tarotSpreads.length > 3 ? "Много раскладов" : "Мало раскладов";
console.log("Статус раскладов:", spreadStatus);

let userName = null; 
let userNameDisplay = userName ?? "Незнакомец";
console.log("Приветствуем,", userNameDisplay);


console.log("Все расклады через for");
for (let i = 0; i < tarotSpreads.length; i++) {
    console.log((i + 1) + ". " + tarotSpreads[i]);
}

console.log("Расклады без 'Да или нет' (continue)");

for (let i = 0; i < tarotSpreads.length; i++) {
    if (tarotSpreads[i] === "Да или нет") {
        continue; 
    }
    console.log((i + 1) + ". " + tarotSpreads[i]);
}

console.log("Расклады до 'Расклад на желание' (break)");
for (let i = 0; i < tarotSpreads.length; i++) {
    if (tarotSpreads[i] === "Расклад на желание") {
        break; 
    }
    console.log((i + 1) + ". " + tarotSpreads[i]);
}

function checkQuestion(question, minLength) {
    if (!question || question.trim() === "") {
        throw new Error("Вопрос не может быть пустым! Задайте свой вопрос картам.");
    }
    if (question.length < minLength) {
        throw new Error("Вопрос слишком короткий. Минимум " + minLength + " символов.");
    }
    return "Ваш вопрос принят: «" + question + "»";
}

const formatCardName = (name) => "🔮 " + name.toUpperCase() + " 🔮";
console.log("Проверка функции checkQuestion");


try {
    let result1 = checkQuestion("Что меня ждет в будущем?", 5);
    console.log(result1);
} catch (error) {
    console.log("Ошибка:", error.message);
} finally {
    console.log("Проверка 1 завершена\n");
}


try {
    let result2 = checkQuestion("", 5);
    console.log(result2);
} catch (error) {
    console.log("Ошибка:", error.message);
} finally {
    console.log("Проверка 2 завершена\n");
}

try {
    let result3 = checkQuestion("Да?", 5);
    console.log(result3);
} catch (error) {
    console.log("Ошибка:", error.message);
} finally {
    console.log("Проверка 3 завершена\n");
}

console.log("Стрелочная функция formatCardName");
console.log(formatCardName("Шут"));
console.log(formatCardName("Маг"));
console.log(formatCardName("Жрица"));