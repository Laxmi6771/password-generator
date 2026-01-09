const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");

const upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerLetters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+[]{}<>?/";

function generatePassword() {
  let characters = "";
  let password = "";

  if (uppercaseEl.checked) characters += upperLetters;
  if (lowercaseEl.checked) characters += lowerLetters;
  if (numbersEl.checked) characters += numbers;
  if (symbolsEl.checked) characters += symbols;

  if (characters === "") {
    message.style.color = "red";
    message.innerText = "Select at least one option!";
    return;
  }

  for (let i = 0; i < lengthEl.value; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  passwordEl.value = password;
  message.innerText = "";
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", () => {
  if (passwordEl.value === "") return;

  navigator.clipboard.writeText(passwordEl.value);
  message.style.color = "green";
  message.innerText = "Password copied!";
});
