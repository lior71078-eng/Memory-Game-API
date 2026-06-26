let firstCard = null;
let secondCard = null;
let matches = 0;

const startBtn = document.getElementById("startBtn");
const gameType = document.getElementById("gameType");
const message = document.getElementById("message");

startBtn.addEventListener("click", async () => {
    let selectedOption = gameType.value;
    if (!selectedOption) {
        alert("Please choose a category");
        return;
    }
    if (selectedOption === "random") {
        const games = ["harry", "dogs", "countries"];
        selectedOption = games[Math.floor(Math.random() * games.length)];
    }

    if (selectedOption === "harry") {
        matches = 0;
        message.textContent = "";
        firstCard = null;
        secondCard = null;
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
        const cards = [
        ...selectedCharacters,
        ...selectedCharacters
        ];

        cards.sort(() => Math.random() - 0.5);
        const gameBoard = document.getElementById("gameBoard");
        gameBoard.innerHTML = "";
        cards.forEach(card => {
            gameBoard.innerHTML += `
            <div class="card" data-image="${card.image}"><img
            src="back-card.jpg"
            width="150"
            height="200"></div>`;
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
                }

                else{
                    secondCard = card;
                    if(firstCard.dataset.image === secondCard.dataset.image){
                        matches++;
                        if(matches === 6){
                            message.textContent = "You Win";
                        }
                        firstCard = null;
                        secondCard = null;
                    }

                    else{
                        const first = firstCard;
                        const second = secondCard;
                        setTimeout(() => {
                            first.querySelector("img").src = "back-card.jpg";
                            second.querySelector("img").src = "back-card.jpg";
                        }, 1000);

                        firstCard = null;
                        secondCard = null;
                    }

                }

            });

        });

    }

    if (selectedOption === "dogs") {
        matches = 0;
        message.textContent = "";
        firstCard = null;
        secondCard = null;
        const response = await fetch(
        "https://dog.ceo/api/breeds/image/random/6"
        );

        const data = await response.json();
        const selectedDogs = data.message;
        const cards = [
        ...selectedDogs,
        ...selectedDogs
        ];

        cards.sort(() => Math.random() - 0.5);
        const gameBoard = document.getElementById("gameBoard");
        gameBoard.innerHTML = "";
        cards.forEach(card => {
            gameBoard.innerHTML += `
            <div class="card" data-image="${card}"><img
            src="back-card.jpg"
            width="150"
            height="200"></div>`;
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
                }

                else{
                    secondCard = card;
                    if(firstCard.dataset.image === secondCard.dataset.image){
                        matches++;
                        if(matches === 6){
                            message.textContent = "You Win";
                        }

                        firstCard = null;
                        secondCard = null;
                    }

                    else{
                        const first = firstCard;
                        const second = secondCard;
                        setTimeout(() => {
                            first.querySelector("img").src = "back-card.jpg";
                            second.querySelector("img").src = "back-card.jpg";
                        }, 1000);

                        firstCard = null;
                        secondCard = null;
                    }

                }

            });

        });

    }

    if (selectedOption === "countries") {
        
        matches = 0;
        message.textContent = "";
        firstCard = null;
        secondCard = null;

        const response = await fetch(
            "https://api.restcountries.com/countries/v5?limit=20",{
                headers: {
                    Authorization: "Bearer rc_live_75661326dbe3473fa541683fbd09a19c"
                }

            }

        );

        const data = await response.json();
        const selectedCountries = data.data.objects
        .filter(country => country.flag.url_png)
        .sort(() => Math.random() - 0.5)
        .slice(0, 6);
        const cards = [
            ...selectedCountries,
            ...selectedCountries
        ];

        cards.sort(() => Math.random() - 0.5);
        const gameBoard = document.getElementById("gameBoard");
        gameBoard.innerHTML = "";
        cards.forEach(card => {
            gameBoard.innerHTML += `
            <div class="card" data-image="${card.flag.url_png}"><img
            src="back-card.jpg"
            width="150"
            height="200"></div>`;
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
                }

                else{
                    secondCard = card;
                    if(firstCard.dataset.image === secondCard.dataset.image){
                        matches++;
                        if(matches === 6){
                            message.textContent = "You Win";
                        }

                        firstCard = null;
                        secondCard = null;
                    }

                    else{
                        const first = firstCard;
                        const second = secondCard;
                        setTimeout(() => {
                            first.querySelector("img").src = "back-card.jpg";
                            second.querySelector("img").src = "back-card.jpg";
                        }, 1000);

                        firstCard = null;
                        secondCard = null;
                    }
                }
            });

        });
    }
});
