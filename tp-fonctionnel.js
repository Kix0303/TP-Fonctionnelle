// TP - Introduction au fonctionnel
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function (t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// =========================
// Partie 1
// =========================
var counter = 0;
function add(a, b) {
    return a + b;
}
function increment() {
    counter++;
    return counter;
}
console.log("=== Partie 1 ===");
console.log("add(2, 3) =", add(2, 3));
console.log("increment() =", increment());
console.log("increment() =", increment());
console.log("increment() =", increment());
// =========================
// Partie 2
// =========================
var student = { name: "Léo", grade: 14 };
function updateGrade(student, newGrade) {
    // On retourne un nouvel objet, on ne touche pas à l'original
    return __assign(__assign({}, student), { grade: newGrade });
}
var updatedStudent = updateGrade(student, 18);
console.log("\n=== Partie 2 ===");
console.log("student original :", student);
console.log("student mis à jour :", updatedStudent);
// =========================
// Partie 3
// =========================
function applyNTimes(f, n, x) {
    var result = x;
    for (var i = 0; i < n; i++) {
        result = f(result);
    }
    return result;
}
var double = function (x) { return x * 2; };
console.log("\n=== Partie 3 ===");
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1)); // 8
// =========================
// Partie 4
// =========================
var numbers = [1, 2, 3, 4, 5, 6];
// Exercice 4.1
var result4_1 = numbers
    .filter(function (n) { return n % 2 === 0; }) // [2, 4, 6]
    .map(function (n) { return n * 2; }) // [4, 8, 12]
    .reduce(function (acc, n) { return acc + n; }, 0); // 24
// Exercice 4.2
function sum(arr) {
    return arr.reduce(function (acc, n) { return acc + n; }, 0);
}
function average(arr) {
    if (arr.length === 0)
        return 0;
    return sum(arr) / arr.length;
}
function product(arr) {
    return arr.reduce(function (acc, n) { return acc * n; }, 1);
}
console.log("\n=== Partie 4.1 ===");
console.log("numbers :", numbers);
console.log("Résultat 4.1 (pairs *2 puis somme) =", result4_1); // 24
console.log("\n=== Partie 4.2 ===");
console.log("sum(numbers) =", sum(numbers));
console.log("average(numbers) =", average(numbers));
console.log("product(numbers) =", product(numbers));
// =========================
// Partie 5
// =========================
var users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 15 },
    { name: "Charlie", age: 30 },
    { name: "Diana", age: 17 },
];
// Exercice 5.1
var firstAdult = users.find(function (u) { return u.age >= 18; });
console.log("\n=== Partie 5.1 ===");
console.log("Premier utilisateur majeur (find) :", firstAdult);
// Exercice 5.2
var hasMinor = users.some(function (u) { return u.age < 18; });
var allOver10 = users.every(function (u) { return u.age > 10; });
console.log("\n=== Partie 5.2 ===");
console.log("Y a-t-il au moins un mineur ? (some) =", hasMinor);
console.log("Tous ont plus de 10 ans ? (every) =", allOver10);
// Exercice 5.3
var names = users.map(function (u) { return u.name; });
var hasAlice = names.includes("Alice");
var hasEve = names.includes("Eve");
console.log("\n=== Partie 5.3 ===");
console.log("Noms des utilisateurs :", names);
console.log("La liste contient 'Alice' ? =", hasAlice);
console.log("La liste contient 'Eve' ? =", hasEve);
// Exercice 5.4
var usersWithHobbies = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
];
var allHobbies = usersWithHobbies.flatMap(function (u) { return u.hobbies; });
console.log("\n=== Partie 5.4 ===");
console.log("Tous les hobbies (flatMap) :", allHobbies);
// Exercice 5.5
var usersSortedByAge = __spreadArray([], users, true).sort(function (a, b) { return a.age - b.age; });
var twoYoungest = usersSortedByAge.slice(0, 2);
console.log("\n=== Partie 5.5 ===");
console.log("Utilisateurs triés par âge croissant :", usersSortedByAge);
console.log("Deux plus jeunes :", twoYoungest);
var data = [
    { name: "Alice", age: 25, country: "France" },
    { name: "Bob", age: 15, country: "France" },
    { name: "Charlie", age: 30, country: "Spain" },
    { name: "Diana", age: 22, country: "France" },
];
// 1. Récupérer les adultes français
var frenchAdults = data.filter(function (u) { return u.country === "France" && u.age >= 18; });
// 2. Extraire leurs noms
var frenchAdultNames = frenchAdults.map(function (u) { return u.name; });
// 3. Les trier par âge décroissant
var frenchAdultsSortedDesc = __spreadArray([], frenchAdults, true).sort(function (a, b) { return b.age - a.age; });
// 4. Calculer la moyenne d’âge
var averageAgeFrenchAdults = frenchAdults.reduce(function (acc, u) { return acc + u.age; }, 0) / frenchAdults.length;
console.log("\n=== Partie bonus ===");
console.log("Adultes français :", frenchAdults);
console.log("Noms des adultes français :", frenchAdultNames);
console.log("Adultes français triés par âge décroissant :", frenchAdultsSortedDesc);
console.log("Moyenne d'âge des adultes français :", averageAgeFrenchAdults);
