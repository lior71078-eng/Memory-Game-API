let firstCard = null;
let secondCard = null;
let matches = 0;

const startBtn = document.getElementById("startBtn");
const gameType = document.getElementById("gameType");
const message = document.getElementById("message");

startBtn.addEventListener("click", async () => {

    const selectedOption = gameType.value;

    console.log(selectedOption);

    if (selectedOption === "harry") {

        const response = await fetch(
            "https://hp-api.onrender.com/api/characters"
        );

        const data = await response.json();

        const characters = data.filter(
            character => character.image
        );

        const selectedCharacters = characters
            .sort(() => Math.random() - 0.5)
            .slice(0, 6);

        console.log(selectedCharacters);

        const cards = [
    ...selectedCharacters,
    ...selectedCharacters
];

cards.sort(() => Math.random() - 0.5);

console.log(cards);
       const gameBoard = document.getElementById("gameBoard");

gameBoard.innerHTML = "";

cards.forEach(card => {

gameBoard.innerHTML += `
    <div class="card" data-image="${card.image}">
        <img
            src="back-card.jpg"
            width="150"
            height="200"
        >
    </div>
`;
});

const allCards = document.querySelectorAll(".card");

allCards.forEach(card => {

    card.addEventListener("click", () => {

        const img = card.querySelector("img");

        img.src = card.dataset.image;

        if(firstCard === card){
    return;
}

        if(!firstCard){

    firstCard = card;

    console.log("First Card");

}
else{
    secondCard = card;
    console.log("Second Card");
    if(firstCard.dataset.image === secondCard.dataset.image){
    console.log("MATCH!");
    matches++;
    if(matches === 6){
        message.textContent = "🎉 You Win! 🎉";
    }
    firstCard = null;
    secondCard = null;
}

else{
    console.log("NO MATCH!");
    setTimeout(() => {
        firstCard.querySelector("img").src = "back-card.jpg";
        secondCard.querySelector("img").src = "back-card.jpg";
        firstCard = null;
        secondCard = null;
        }, 1000);
}
}
    });
});
    }
});