// TP - Introduction au fonctionnel

// =========================
// Partie 1
// =========================

let counter = 0;

function add(a: number, b: number): number {
    return a + b;
}

function increment(): number {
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

const student = { name: "Léo", grade: 14 };

function updateGrade(
    student: { name: string; grade: number },
    newGrade: number
) {
    // On retourne un nouvel objet, on ne touche pas à l'original
    return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log("\n=== Partie 2 ===");
console.log("student original :", student);
console.log("student mis à jour :", updatedStudent);

// =========================
// Partie 3
// =========================

function applyNTimes(
    f: (x: number) => number,
    n: number,
    x: number
): number {
    let result = x;
    for (let i = 0; i < n; i++) {
        result = f(result);
    }
    return result;
}

const double = (x: number) => x * 2;

console.log("\n=== Partie 3 ===");
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1)); // 8

// =========================
// Partie 4
// =========================

const numbers = [1, 2, 3, 4, 5, 6];

// Exercice 4.1
const result4_1 = numbers
    .filter((n) => n % 2 === 0) // [2, 4, 6]
    .map((n) => n * 2) // [4, 8, 12]
    .reduce((acc, n) => acc + n, 0); // 24

// Exercice 4.2
function sum(arr: number[]): number {
    return arr.reduce((acc, n) => acc + n, 0);
}

function average(arr: number[]): number {
    if (arr.length === 0) return 0;
    return sum(arr) / arr.length;
}

function product(arr: number[]): number {
    return arr.reduce((acc, n) => acc * n, 1);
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

const users = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 15 },
    { name: "Charlie", age: 30 },
    { name: "Diana", age: 17 },
];

// Exercice 5.1
const firstAdult = users.find((u) => u.age >= 18);
console.log("\n=== Partie 5.1 ===");
console.log("Premier utilisateur majeur (find) :", firstAdult);

// Exercice 5.2
const hasMinor = users.some((u) => u.age < 18);
const allOver10 = users.every((u) => u.age > 10);

console.log("\n=== Partie 5.2 ===");
console.log("Y a-t-il au moins un mineur ? (some) =", hasMinor);
console.log("Tous ont plus de 10 ans ? (every) =", allOver10);

// Exercice 5.3
const names = users.map((u) => u.name);
const hasAlice = names.includes("Alice");
const hasEve = names.includes("Eve");

console.log("\n=== Partie 5.3 ===");
console.log("Noms des utilisateurs :", names);
console.log("La liste contient 'Alice' ? =", hasAlice);
console.log("La liste contient 'Eve' ? =", hasEve);

// Exercice 5.4
const usersWithHobbies = [
    { name: "Alice", hobbies: ["climbing", "yoga"] },
    { name: "Bob", hobbies: ["gaming"] },
    { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap((u) => u.hobbies);

console.log("\n=== Partie 5.4 ===");
console.log("Tous les hobbies (flatMap) :", allHobbies);

// Exercice 5.5
const usersSortedByAge = [...users].sort((a, b) => a.age - b.age);
const twoYoungest = usersSortedByAge.slice(0, 2);

console.log("\n=== Partie 5.5 ===");
console.log("Utilisateurs triés par âge croissant :", usersSortedByAge);
console.log("Deux plus jeunes :", twoYoungest);

// =========================
// Partie bonus
// =========================

type User = { name: string; age: number; country: string };

const data: User[] = [
    { name: "Alice", age: 25, country: "France" },
    { name: "Bob", age: 15, country: "France" },
    { name: "Charlie", age: 30, country: "Spain" },
    { name: "Diana", age: 22, country: "France" },
];

// 1. Récupérer les adultes français
const frenchAdults = data.filter(
    (u) => u.country === "France" && u.age >= 18
);

// 2. Extraire leurs noms
const frenchAdultNames = frenchAdults.map((u) => u.name);

// 3. Les trier par âge décroissant
const frenchAdultsSortedDesc = [...frenchAdults].sort(
    (a, b) => b.age - a.age
);

// 4. Calculer la moyenne d’âge
const averageAgeFrenchAdults =
    frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log("\n=== Partie bonus ===");
console.log("Adultes français :", frenchAdults);
console.log("Noms des adultes français :", frenchAdultNames);
console.log("Adultes français triés par âge décroissant :", frenchAdultsSortedDesc);
console.log("Moyenne d'âge des adultes français :", averageAgeFrenchAdults);


