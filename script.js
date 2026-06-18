let firstCard = null;
let secondCard = null;

const startBtn = document.getElementById("startBtn");
const gameType = document.getElementById("gameType");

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
            src="${card.image}"
            width="150"
            height="200"
        >
    </div>
`;

});

const allCards = document.querySelectorAll(".card");

allCards.forEach(card => {

    card.addEventListener("click", () => {

        if(!firstCard){
    firstCard = card.dataset.image;
    console.log("First:", firstCard);
}
else{
    secondCard = card.dataset.image;
    console.log("Second:", secondCard);

    if(firstCard === secondCard){
        console.log("MATCH!");
    }
    else{
        console.log("NO MATCH!");
    }

    firstCard = null;
    secondCard = null;
}

    });

});
    }

});