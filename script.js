"use strict";
//count = 5;

function sumPrices(list) {
    let sum = 0;
    for (let i = 0; i < list.length; i++){ //i <= list.length заменили
        sum += list[i].price;
    }
    return sum;
}

console.log(sumPrices([{ price: 100 }, { price: 250 }]));
//Uncaught ReferenceError: assignment to undeclared variable count
//<anonymous> http://127.0.0.1:5500/script.js:2
//"use strict" работает, но позволил мне сделать переменную 
//count = 5 без объявления, нельзя присваивать не объявленной переменной

const tarotSpread = {
    title: "Карты любви",
    cardCount: 3,
    tags: ["любовь", "отношения"],
    author: { name: "Виртуальная гадалка" }
};
const sameSpread = tarotSpread;
sameSpread.title = "Изменено через ссылку";
console.log("Оригинал после изменения ссылки:", tarotSpread.title); 

const shallowCopy = { ...tarotSpread };
shallowCopy.tags.push("новый тег");
console.log("Оригинал после push в spread:", tarotSpread.tags);

const deepCopy = structuredClone(tarotSpread);
deepCopy.tags.push("еще один тег");
console.log("Оригинал после push в deep copy:", tarotSpread.tags.length); 


function TarotCard(name, price) {
    this.name = name;
    this.price = price;
}

TarotCard.prototype.describe = function() {
    return `${this.name}: ${this.price} ₽`;
};

const fool = new TarotCard("Шут", 0);
const magician = new TarotCard("Маг", 100);

console.log("fool instanceof TarotCard:", fool instanceof TarotCard); 
console.log("Методы равны?", fool.describe === magician.describe);   

const showCard = fool.describe; 

const boundShow = fool.describe.bind(fool);
console.log("Исправленный вызов:", boundShow()); 


const tarotCard = {
    title: "Маг",
    _price: 100, 
    
    get priceText() {
        return `${this._price} ₽`;
    },
    
    set price(value) {
        if (value < 0) throw new Error("Цена не может быть отрицательной!");
        this._price = value;
    }
};

console.log("Текст цены:", tarotCard.priceText); 

Object.defineProperty(tarotCard, "id", {
    value: 1,
    writable: false,   
    enumerable: true   
});

try {
    tarotCard.id = 2;
    console.log("ID изменен:", tarotCard.id);
} catch (e) {
    console.log("Ошибка изменения ID:", e.message);
}

console.log("Keys:", Object.keys(tarotCard));       
console.log("Values:", Object.values(tarotCard));    
console.table(Object.entries(tarotCard)); 


//5
const spreads = [
    { title: "Карты любви", tags: ["любовь", "отношения", "будущее"] },
    { title: "Завеса будущего", tags: ["судьба", "совет", "будущее"] },
    { title: "Да или Нет", tags: ["выбор", "быстрый"] },
    { title: "Расклад на желание", tags: ["мечта", "цель", "будущее"] },
    { title: "Кармический узел", tags: ["карма", "прошлое", "отношения"] }
];

const uniqueTags = new Set();
for (const spread of spreads) {
    for (const tag of spread.tags) {
        uniqueTags.add(tag);
    }
}
console.log("Уникальные теги:", [...uniqueTags]);

const tagCounts = new Map();
for (const spread of spreads) {
    for (const tag of spread.tags) {
        tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
}

console.log("--- Подсчёт тегов:");
for (const [tag, count] of tagCounts) {
    console.log(`${tag}: ${count}`);
}

const { title, description = "Нет описания", ...rest } = spreads[0];
console.log("Название:", title);           
console.log("Описание:", description);     
console.log("Остальные поля:", rest);  

//6
const creationDate = new Date("2026-09-12"); 
console.log("Дата создания (RU):", creationDate.toLocaleDateString("ru-RU"));

const daysPassed = Math.floor((Date.now() - creationDate.getTime()) / 86400000);
console.log("Дней с момента создания:", daysPassed);

const cardsData = [
    { name: "Шут", price: 0 },
    { name: "Маг", price: 100 }
];

const jsonString = JSON.stringify(cardsData, null, 2);
console.log("JSON строка:", jsonString);

const parsedCopy = JSON.parse(jsonString);

parsedCopy[0].name = "Измененный Шут";
console.log("Оригинал:", cardsData[0].name); 
console.log("Копия:", parsedCopy[0].name);

//7
function averageOf(list) {
    if (list.length === 0) return 0;
    let sum = 0;
    for (const x of list) sum += x;
    return sum / list.length;
}

console.assert(averageOf([4, 2]) === 3, "Ошибка: среднее [4, 2] должно быть 3");
console.assert(averageOf([]) === 0, "Ошибка: среднее пустого массива должно быть 0");
console.assert(averageOf([5]) === 5, "Ошибка: среднее [5] должно быть 5");

console.log("Все проверки пройдены успешно!");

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