
const categories = {
  Action: [
    "Ninja Fighter","Space Battle","Robot Attack","Shadow Warrior",
    "Super Soldier","Zombie Escape","Alien Shooter","Stickman Fight",
    "Dragon Battle","Monster Hunter","Cyber Warrior","Castle Defender",
    "Pixel Combat","Samurai Quest","Laser Hero"
  ],
  Racing: [
    "Speed Racer","City Driving","Turbo Car","Desert Racing",
    "Mountain Drive","Drift Challenge","Street Racer","Formula Speed",
    "Bike Racing","Highway Rush","Offroad Adventure","Parking Master",
    "Monster Truck","Super Kart","Traffic Racer"
  ],
  Sports: [
    "Football Stars","Basketball Pro","Cricket Champion","Tennis Match",
    "Volleyball Hero","Penalty Shootout","Golf Challenge","Table Tennis",
    "Hockey Stars","Baseball Pro","Badminton Match","Bowling King",
    "Archery Sports","Pool Master","Skateboard Pro"
  ],
  Puzzle: [
    "Block Puzzle","Number Master","Brain Challenge","Word Search",
    "Memory Match","Color Puzzle","Jigsaw World","2048 Challenge",
    "Sudoku Master","Maze Escape","Bubble Match","Chess Master",
    "Tile Match","Logic Quest","Shape Sorter"
  ],
  Adventure: [
    "Jungle Quest","Treasure Island","Lost Temple","Magic Forest",
    "Pirate Adventure","Mystery Cave","Sky Explorer","Island Survival",
    "Dungeon Quest","Crystal Kingdom","Hero Journey","Dragon Island",
    "Mountain Explorer","Space Adventure","Secret Castle"
  ],
  Arcade: [
    "Classic Snake","Tic Tac Toe","Flappy Bird Style","Brick Breaker",
    "Space Invaders Style","Fruit Catcher","Ball Bounce","Color Switch",
    "Jumping Hero","Endless Runner","Bubble Shooter","Stack Tower",
    "Paddle Ball","Mini Golf","Target Smash"
  ],
  More: [
    "Farm Life","Cooking Time","Pet World","Fashion Studio",
    "City Builder","Hotel Manager","Fishing Fun","Garden Master",
    "Music Challenge","Card Memory","Word Builder","Magic Blocks",
    "Water Sort","Car Parking","Tower Defense"
  ]
};

const icons = {
  Action:"⚔️",
  Racing:"🏎️",
  Sports:"🏆",
  Puzzle:"🧩",
  Adventure:"🗺️",
  Arcade:"🕹️",
  More:"🌟"
};

let games = [];
let selectedCategory = "All";

Object.entries(categories).forEach(([category,names]) => {
  names.forEach((name,index) => {
    games.push({
      id: games.length + 1,
      name,
      category,
      icon: icons[category],
      playable: ["Classic Snake","Tic Tac Toe"].includes(name)
    });
  });
});

const grid = document.getElementById("gamesGrid");

function renderGames() {
  const query = document.getElementById("search").value.toLowerCase();

  const filtered = games.filter(game =>
    (selectedCategory === "All" ||
     selectedCategory === game.category) &&
    game.name.toLowerCase().includes(query)
  );

  document.getElementById("gameCount").textContent =
    filtered.length + " Games";

  grid.innerHTML = "";

  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";

    const image = document.createElement("div");
    image.className = "game-image";
    image.textContent = game.icon;

    const info = document.createElement("div");
    info.className = "game-info";

    const title = document.createElement("h3");
    title.textContent = game.id + ". " + game.name;

    const category = document.createElement("p");
    category.textContent = game.category;

    const play = document.createElement("span");
    play.className = "play";
    play.textContent = game.playable ? "▶ Play Now" : "View Game";

    info.append(title, category, play);
    card.append(image, info);

    card.addEventListener("click", () => openGame(game));
    grid.appendChild(card);
  });

  if (filtered.length === 0) {
    grid.textContent = "No games found.";
  }
}

function setCategory(category, button) {
  selectedCategory = category;

  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");
  renderGames();
}

function showHome() {
  document.getElementById("homeView").hidden = false;
  document.getElementById("playerView").hidden = true;
  document.getElementById("gameArea").innerHTML = "";
  window.scrollTo(0,0);
}

function openGame(game) {
  document.getElementById("homeView").hidden = true;
  document.getElementById("playerView").hidden = false;

  document.getElementById("gameTitle").textContent = game.name;

  const area = document.getElementById("gameArea");
  area.innerHTML = "";

  document.getElementById("gameDescription").textContent =
    game.playable
      ? "Enjoy this playable browser game!"
      : "This is a game catalog listing. Add an authorized game file or embed URL to make it playable.";

  if (game.name === "Classic Snake") {
    startSnake(area);
  } else if (game.name === "Tic Tac Toe") {
    startTicTacToe(area);
  } else {
    const message = document.createElement("div");
    message.className = "game-message";
    message.innerHTML = "<h2>🎮 Coming Soon!</h2><p>This game needs its own playable game file.</p>";
    area.appendChild(message);
  }

  window.scrollTo(0,0);
}

// SNAKE GAME

function startSnake(area) {
  area.innerHTML = `
    <h3 class="game-message">🐍 Classic Snake</h3>
    <p class="game-message">Score: <span id="snakeScore">0</span></p>
    <canvas id="snakeCanvas" width="360" height="360"></canvas>
    <div class="game-message">
      <button onclick="snakeDirection('up')">⬆️</button><br>
      <button onclick="snakeDirection('left')">⬅️</button>
      <button onclick="snakeDirection('down')">⬇️</button>
      <button onclick="snakeDirection('right')">➡️</button>
      <br><button onclick="startSnake(document.getElementById('gameArea'))">Restart</button>
    </div>
  `;

  const canvas = document.getElementById("snakeCanvas");
  const ctx = canvas.getContext("2d");

  let snake = [{x:10,y:10}];
  let food = {x:5,y:5};
  let direction = "right";
  let nextDirection = "right";
  let score = 0;
  let alive = true;

  window.snakeDirection = dir => {
    const opposite = {
      up:"down",down:"up",left:"right",right:"left"
    };
    if (opposite[direction] !== dir) nextDirection = dir;
  };

  function draw() {
    if (!alive) return;

    direction = nextDirection;

    const head = {...snake[0]};

    if (direction === "up") head.y--;
    if (direction === "down") head.y++;
    if (direction === "left") head.x--;
    if (direction === "right") head.x++;

    const eating = head.x === food.x && head.y === food.y;

    if (
      head.x < 0 || head.x >= 20 ||
      head.y < 0 || head.y >= 20 ||
      snake.some((part,i) =>
        (eating || i < snake.length - 1) &&
        part.x === head.x && part.y === head.y
      )
    ) {
      alive = false;
      ctx.fillStyle = "white";
      ctx.font = "25px Arial";
      ctx.fillText("GAME OVER",105,185);
      return;
    }

    snake.unshift(head);

    if (eating) {
      score++;
      document.getElementById("snakeScore").textContent = score;
      food = {
        x:Math.floor(Math.random()*20),
        y:Math.floor(Math.random()*20)
      };
    } else {
      snake.pop();
    }

    ctx.fillStyle = "#080e19";
    ctx.fillRect(0,0,360,360);

    ctx.fillStyle = "#a78bfa";
    snake.forEach(part =>
      ctx.fillRect(part.x*18+1,part.y*18+1,16,16)
    );

    ctx.fillStyle = "#ff5959";
    ctx.fillRect(food.x*18+2,food.y*18+2,14,14);
  }

  const timer = setInterval(() => {
    if (!document.body.contains(canvas)) {
      clearInterval(timer);
      return;
    }
    if (!alive) {
      clearInterval(timer);
      return;
    }
    draw();
  },140);

  document.onkeydown = e => {
    const keys = {
      ArrowUp:"up",
      ArrowDown:"down",
      ArrowLeft:"left",
      ArrowRight:"right"
    };
    if (keys[e.key]) {
      e.preventDefault();
      snakeDirection(keys[e.key]);
    }
  };

  draw();
}

// TIC TAC TOE

function startTicTacToe(area) {
  let board = ["","","","","","","","",""];
  let finished = false;

  area.innerHTML = `
    <div class="game-message">
      <h2>⭕ Tic Tac Toe ❌</h2>
      <p id="tttStatus">Your turn: X</p>
      <div id="tttBoard" style="
        display:grid;
        grid-template-columns:repeat(3,80px);
        gap:7px;
        justify-content:center;
        margin:20px;
      "></div>
      <button id="tttReset">Restart Game</button>
    </div>
  `;

  const boardElement = document.getElementById("tttBoard");
  const status = document.getElementById("tttStatus");

  function checkWinner() {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    return wins.some(([a,b,c]) =>
      board[a] && board[a] === board[b] &&
      board[b] === board[c]
    );
  }

  function render() {
    boardElement.innerHTML = "";

    board.forEach((value,index) => {
      const cell = document.createElement("button");
      cell.textContent = value || " ";
      cell.style.height = "75px";
      cell.style.fontSize = "30px";

      cell.onclick = () => {
        if (finished || board[index]) return;

        board[index] = "X";

        if (checkWinner()) {
          finished = true;
          status.textContent = "X Wins!";
        } else if (board.every(Boolean)) {
          finished = true;
          status.textContent = "Draw!";
        } else {
          const empty = board
            .map((v,i) => v ? -1 : i)
            .filter(i => i !== -1);

          const choice = empty[Math.floor(Math.random()*empty.length)];
          board[choice] = "O";

          if (checkWinner()) {
            finished = true;
            status.textContent = "O Wins!";
          } else if (board.every(Boolean)) {
            finished = true;
            status.textContent = "Draw!";
          } else {
            status.textContent = "Your turn: X";
          }
        }

        render();
      };

      boardElement.appendChild(cell);
    });
  }

  document.getElementById("tttReset").onclick = () => {
    board = ["","","","","","","","",""];
    finished = false;
    status.textContent = "Your turn: X";
    render();
  };

  render();
}

renderGames();
