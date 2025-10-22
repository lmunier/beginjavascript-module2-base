// 🦁 Importe cette fonction
import { prompt } from "./helper.js";

console.log("ADDITION-MASTER ™️");

// 🦁 Utilise la fonction "prompt" pour demander le premier nombre à l'utilisateur
// 🦁 Stocke le résultat dans une variable "firstNumber" et utilise `Number()` pour convertir la valeur en nombre
// 💡 await prompt('Enter your name: ') permet de récupérer la valeur saisie par l'utilisateur

const firstNumber = await getNumberInput("Enter the first number :\n");
const secondNumber = await getNumberInput("Enter the second number :\n");
performOperation(
  "Enter the choosen operation from [+, -, /, *, %]\n",
  firstNumber,
  secondNumber
);

// 🦁 Affiche l'addition des deux nombres

// Define function to get number input with validation and text to print
/**
 * Get a numeric input from the user with validation.
 * @param {string} promptText - The message to display to the user.
 * @returns {Promise<number>} The validated number entered by the user.
 */
async function getNumberInput(promptText) {
  let quit = false;
  let number;

  do {
    const input = await prompt(promptText);
    number = Number(input);

    if (Number.isFinite(number)) {
      quit = true;
    } else {
      console.log("❌ Invalid input! Please enter a valid number.");
    }
  } while (!quit);

  return number;
}
/**
 * Get a numeric input from the user with validation.
 * @param {string} promptText - The message to display to the user.
 * @param {number} firstNumber - The first number to use for the operation.
 * @param {number} secondNumber - The second number to use for the operation.
 */
async function performOperation(promptText, firstNumber, secondNumber) {
  let operation = "";
  let quit = false;

  do {
    const input = await prompt(promptText);
    operation = input;

    switch (operation) {
      case "+":
        console.log("Addition Result:", firstNumber + secondNumber);
        quit = true;
        break;

      case "-":
        console.log("Soustraction Result:", firstNumber - secondNumber);
        quit = true;
        break;

      case "/":
        if (secondNumber === 0) {
          console.error("[Error] - Division by Zero");
        } else {
          console.log("Division Result:", firstNumber / secondNumber);
        }

        quit = true;
        break;

      case "*":
        console.log("Multiplication Result:", firstNumber * secondNumber);
        quit = true;
        break;

      case "%":
        console.log("Modulo Result:", firstNumber % secondNumber);
        quit = true;
        break;

      default:
        console.log("❌ Invalid operation! Please enter a valid one.");
        break;
    }
  } while (!quit);
}
