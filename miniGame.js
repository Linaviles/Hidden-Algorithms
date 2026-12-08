let player = document.getElementById('player');
let playerStyle = window.getComputedStyle(player);
let playerBottom = parseInt(playerStyle.bottom);
let playerRight = parseInt(playerStyle.right);
let playerWidth = parseInt(playerStyle.width);

//Text Reserve
const mainText = ["filler text", "People think that becoming addicted to a game is a moral failing.", "In reality these mobile games are designed to be this way.", "Take this simple jump and run game", 'Everything about this design is supposed to be fun and competitive','From the score on the upper left hand side to the pretty colored obstacles you have to hop over.', "Something like this can already hook people in.",
    "You ever wonder how simple mobile games make so much revenue?", "Honestly you may not even be good at your favorite mobile game.", "These hidden systems track when your most likely to die and give you a life line.", "When you finally beat your highscore they make the game harder.", "They will offer you an ad to revive or you pay with your own money.", "They also categorize you based on how many ads you're willing to watch to revive.",
    "They track your online searches to give you the most profitable advertisements, and they do all this behind the scenes.", "The next time you're watching an ad for one of these mobile games pay attention to what their showing you.", "If its something that you were searching for outside the app then it’s likely that this game has been tracking you behind the scenes.", "This is a list of what the most profitable mobile game might keep track of.",
    "1. They can track your phone model, location and age.","2. Cross app tracking: They can track what you search for outside the app,this includes other apps, websites, or other linked accounts","3.Instead of using cookies they collect all your data by Mobile Advertising ID which is a string of letters and numbers unique to your device", "On iOS it's called IDFA (Identifier for Advertisers).", "On Android it's called GAID (Google Advertising ID).",
    "With your MAID information, location, phone model, and age, they are able to identify you and sell your information to third party apps or data brokers.", "One of the biggest app that does this extremely well is Block Blast.", "A Tetris like puzzle game that recently became popular", "Within Block Blast there is a function that calculates the most expensive ad to generate RewardHighValueAdHarvestTrait.", "First, it checks wether you watched the past three rewarded ads.",
    "Then it checks wether the next loaded ad is 3.5 times more than the one previously watched.","Finally it checks wether you are 1000 points past your high score.", "The code will then generate a lethal set of block pieces where theres no way of winning", "You die and they suggest you watch the expensive ad to revive.","These types of games will swear that their algorithm is not baised.","That it’s all random, but clearly there is a hidden algorithm that the average person would not be able to figure out.", 
    "This has just recently become public information with the use of reverse engineering (against the will of the Block Blasts creators).", "But imagine what other features might be hidden in games you may casually play just like Block Blast.", "They will either waste your time watching ads or waste your money.", "Either way you end up losing while they end up profiting off you.", "You are their product."
];
const deathDialouge = ["Games keep track of when you die", 'In 2025 over $12 billion were made from mobile app ad revenues',
    'Block Blast has made approximately $127 million in ad revenue', 'Candy Crush Saga has made over $200 million in ad revenue', 'Do you play any of these games?',
    'They manipulate your pricing, they manipulate your ads, they affect your attention span, what else can they do?', 'Maybe it is time to delete all these games from your phone',
    'Wow you die quite often, maybe I should lower the intensity for you?'
];
let counter = Math.floor(Math.random() * deathDialouge.length);
let index = 0;

let textElement = document.getElementById('main-text');

let lastButton = document.getElementById('last-button');

let textTimer = setInterval(() => {
    textElement.classList.add("fade-out");

    setTimeout(() => {
        index++;
        textElement.textContent = mainText[index];
        textElement.classList.remove("fade-out");

        if(index === mainText.length - 1){
            clearInterval(textTimer);
            setTimeout(endGame, 5000);

        }
    }, 500); 
}, 8000); 


let ground = document.getElementById('ground');
let groundHeight = parseInt(window.getComputedStyle(ground).height);

let isJumping = false;
let isGameOver = false;
let upTime;
let downTime;
let obstacleTimeout;

let displayScore = document.getElementById('score');
let score = 0;

const startBottom = playerBottom;

function jump(){
    if(isJumping || isGameOver) return;
    isJumping = true;

    upTime = setInterval(() => {
        playerBottom += 10;
        player.style.bottom = playerBottom + 'px';

        if(playerBottom >= groundHeight + 250){
            clearInterval(upTime);

            downTime = setInterval(() => {
                playerBottom -= 10;
                player.style.bottom = playerBottom + 'px';

                if(playerBottom <= groundHeight){
                    clearInterval(downTime);
                    isJumping = false;
                }
            }, 20);
        }
    }, 20);
}

function showScore(){
    if(isGameOver) return;
    score++;
    displayScore.innerText = score;
}
setInterval(showScore, 100);

function generateObs(){
    if(isGameOver) return;

    let obstacle = document.createElement('div');
    obstacle.classList.add('obstacle');
    document.body.appendChild(obstacle);

    let obstacleRight = -30;
    let obstacleWidth = 30;
    let obstacleHeight = Math.floor(Math.random() * 50) + 50;

    obstacle.style.right = obstacleRight + 'px';
    obstacle.style.height = obstacleHeight + 'px';

    function moveObstacle(){
        if(isGameOver || !obstacle.isConnected){
            clearInterval(obstacleInterval);
            return;
        }

        obstacleRight += 5;
        obstacle.style.right = obstacleRight + 'px';

        let overlapsSideways =
            obstacleRight + obstacleWidth >= playerRight &&
            obstacleRight <= playerRight + playerWidth;
        let tooLow = playerBottom <= groundHeight + obstacleHeight;

        if(overlapsSideways && tooLow){
            alert(deathDialouge[counter]);
            restartGame();
            return;
        }

        
        if(obstacleRight > window.innerWidth){
            clearInterval(obstacleInterval);
            obstacle.remove();
        }
    }

    let obstacleInterval = setInterval(moveObstacle, 20);
    let randomTimeout = Math.floor(Math.random() * 1000) + 1800; 
    obstacleTimeout = setTimeout(generateObs, randomTimeout);
}


function clearBoard(){
    clearInterval(upTime);
    clearInterval(downTime);
    clearTimeout(obstacleTimeout);
    document.querySelectorAll('.obstacle').forEach(o => o.remove());
    playerBottom = startBottom;
    player.style.bottom = playerBottom + 'px';
    isJumping = false;
}

function restartGame(){
    clearBoard();
    score = 0;
    displayScore.innerText = score;
    counter = Math.floor(Math.random() * deathDialouge.length);
    obstacleTimeout = setTimeout(generateObs, 1000);
}

function endGame(){
    isGameOver = true;
    clearBoard();
    lastButton.style.display = "block";
    
}

function control(e){
    if(e.key === 'ArrowUp' || e.key === ' '){
        jump();
    }
}

document.addEventListener('keydown', control);
generateObs();
