const prompt = require("prompt-sync")();
console.log("Welcome to Squid Game of Guessing Numbers!");
const minRange = 1;
const maxRange = 100;
const maxAttempts = 10;
let timesPlayed = 0;
let roundsWon = 0;
while (true) {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  let guessedCorrectly = false;
  console.log("I'm thinking of a number between 1 to 100");
  console.log("You have " + maxAttempts + " attempts to guess it!");

  while (attempts < maxAttempts) {
    const userNumber = Number(prompt("Please enter your number: "));
    attempts++;
    if (userNumber < minRange || userNumber > maxRange) {
      console.log("Please enter a number between 1 to 100");
    } else if (userNumber < randomNumber) {
      console.log("📉 Accuracy is too low!");
    } else if (userNumber > randomNumber) {
      console.log("📈 Accuracy is too high!");
    } else {
      console.log(
        "🎉 Congratulations! You guessed correctly " +
          randomNumber +
          " in " +
          attempts +
          " Attempts",
      );
      guessedCorrectly = true;
      break;
    }
    console.log("Attempts left: " + (maxAttempts - attempts));
    console.log("-----------------------------------");
  }
  timesPlayed++;

  if (!guessedCorrectly) {
    console.log(
      "Oops! You have no more chances. The correct number " + randomNumber,
    );
  } else {
    roundsWon++;
  }
  const playAgain = prompt(
    "Would you like to try again? (YES / NO): ",
  ).toLowerCase();
  if (playAgain !== "yes") {
    break;
  }
}
console.log("\n🎮 Thanks for playing!");
console.log("Rounds played: " + timesPlayed);
console.log("Rounds won: " + roundsWon);
