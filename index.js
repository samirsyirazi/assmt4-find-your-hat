// const prompt = require("prompt-sync")({ sigint: true });
import promptSync from 'prompt-sync';
import process from 'process';
const prompt = promptSync({ sigint: true });


// TODO: Game elements/assets constants
const HAT = '^';
const HOLE = 'O';
const GRASS = '░';
const PLAYER = '*';
const TRAIL = '+';

// TODO: UP / DOWN / LEFT / RIGHT / QUIT keyboard constants
const UP = "W";
const DOWN = "S";
const LEFT = "A";
const RIGHT = "D";
const QUIT = "Q";

// TODO: MSG_UP / MSG_DOWN / MSG_LEFT / MSG_RIGHT / MSG_ QUIT / MSG_INVALID message constants
const FEEDBACK_UP = "You moved up.";
const FEEDBACK_DOWN = "You moved down.";
const FEEDBACK_LEFT = "You moved left.";
const FEEDBACK_RIGHT = "You moved right.";
const FEEDBACK_QUIT = "You have quit the game.";
const FEEDBACK_INVALID = "Invalid key.";

// TODO: WIN / LOSE / OUT / QUIT / MOVE messages constants
const FEEDBACK_WIN_MSG = "Congratulations, you won!";
const FEEDBACK_LOSE_MSG = "Game over. You fell into the hole!";
const FEEDBACK_OUT_MSG = "Game over. You stepped out of the field!";
const FEEDBACK_QUIT_MSG = "Thank you for playing. Good bye.";
const FEEDBACK_MOVE_MSG = "Enter (w)up, (s)down, (a)left, (d)right or (q) quit: ";

// TODO: MAP ROWS, COLUMNS AND PERCENTAGE
const ROWS = 10;
const COLS = 10;
const PERCENT = .2; // random number of holes in the field

class Field {
  // TODO: constructor, a built-in method of a class (invoked when an object of a class is instantiated)
  constructor(map) {
    this.gamePlay = false;  // prepare the start of the game
    this.field = map;       // prepare the field (map)
    this.playerRow = 0;     // player's current row
    this.playerCol = 0;     // player's current column
  }

  // TODO: generateField is a static method, returning a 2D array of the fields
  static generateField(rows, cols, percent) {
    const map = [];                     // map stores the 2D array
    for (let i = 0; i < rows; i++) {    // row
      map[i] = [];

      for (let j = 0; j < cols; j++) {                  // column
        map[i][j] = Math.random() < percent ? HOLE : GRASS; // 20% HOLES, 80% GRASS
      }
    }
    return map;                        // returns a 2D array of the game map
  }

  // TODO: welcomeMessage is a static method, displays a string
  static welcomeMessage(msg) {
    console.log(msg);
  }

  // TODO: setHat positions the hat along a random x and y position within field array
  // !! TODO: Ensure that that HAT does not sit on field[0][0]
  setHat() {
    let x, y;
    do {
      x = Math.floor(Math.random() * ROWS);
      y = Math.floor(Math.random() * COLS);
    }
    while (x === this.playerRow && y === this.playerCol);
    this.field[x][y] = HAT;
  }

  // TODO: printField displays the updated status of the field position
  printField() {
    this.field.forEach(row => {
      console.log(row.join(""));
    });
  }

  // TODO: updateMove displays the move (key) entered by the user
  updateMove(key) {

    let feedback = "";

    switch (key.toUpperCase()) {
      case UP:
        feedback = FEEDBACK_UP;
        break;
      case DOWN:
        feedback = FEEDBACK_DOWN;
        break;
      case LEFT:
        feedback = FEEDBACK_LEFT;
        break;
      case RIGHT:
        feedback = FEEDBACK_RIGHT;
        break;
      case QUIT:
        feedback = FEEDBACK_QUIT;
        break;
      default:
        feedback = FEEDBACK_INVALID;
        break;
    }

    console.log(feedback);
  }

  // !! TODO: updateGame Assessment Challenge
  updateGame(key) {

    // start from the current position
    let newRow = this.playerRow;
    let newCol = this.playerCol;


    switch (key.toUpperCase()) {

      case UP:
        newRow--;
        break;

      case DOWN:
        newRow++;
        break;

      case LEFT:
        newCol--;
        break;

      case RIGHT:
        newCol++;
        break;

      case QUIT:
        console.log(FEEDBACK_QUIT_MSG);
        process.exit();
        break;

      default:
        return;
    }
    // 1. stepped outside the field?
    if (newRow < 0 || newRow >= ROWS || newCol < 0 || newCol >= COLS) {
      console.log(FEEDBACK_OUT_MSG);
      this.gamePlay = false;
      return;
    }

    // 2. what's on the new cell?
    const target = this.field[newRow][newCol];

    if (target === HOLE) {
      console.log(FEEDBACK_LOSE_MSG);
      this.gamePlay = false;
      return;
    }

    if (target === HAT) {
      console.log(FEEDBACK_WIN_MSG);
      this.gamePlay = false;
      return;
    }

    // 3. safe move
    this.field[this.playerRow][this.playerCol] = TRAIL;
    this.field[newRow][newCol] = PLAYER;
    this.playerRow = newRow;
    this.playerCol = newCol;
  }

  //  TODO: start() a public method of the class to start the game
  start() {
    this.gamePlay = true;       // set the gameplay to true
    this.field[this.playerRow][this.playerCol] = PLAYER;  // set the player at its starting position

    // This line of code is to ensure that the player will not be trapped by random holes to the right[0,1] and down [1,0]
    this.field[0][1] = GRASS;
    this.field[1][0] = GRASS;

    this.setHat();              // call method setHat() to set the random hat position

    // while loop to track the player and game status
    while (this.gamePlay) {
      this.printField();                        // print the map
      const input = prompt(FEEDBACK_MOVE_MSG);  // prompt user to move
      this.updateMove(input);
      // !! TODO: call updateGame here
      this.updateGame(input);
    }
    this.printField();    // show the final map when the game ends
  }
}

// TODO: Generate a new field - using Field's static method: generateField
const map = Field.generateField(ROWS, COLS, PERCENT);

// TODO: Generate a welcome message
Field.welcomeMessage("\n ********** WELCOME TO FIND YOUR HAT ********** \n");

// TODO: Create a new instance of the game
const field = new Field(map);

// TODO: Invoke method start(...) from the instance of game object
field.start();
