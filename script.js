// Элементтерди шилтемелөө
const board = document.getElementById('board');
const statusText = document.getElementById('status');

// Юникод шахмат фигураларынын базасы
const pieces = {
    'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟', // Кара фигуралар
    'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔', 'P': '♙', // Ак фигуралар
    '': ''
};

// Баштапкы тактанын абалы матрица түрүндө
let initialBoard = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'],
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']
];

let turn = 'white'; // Оюнду дайыма актар баштайт
let selectedCell = null; // Учурда тандалган фигуранын орду

// Шахмат тактасын экранга чийүү функциясы
function createBoard() {
    board.innerHTML = ''; // Тактаны тазалоо
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            
            // Шахмат тартибинде клеткаларды боёо
            if ((row + col) % 2 === 0) {
                cell.classList.add('white-cell');
            } else {
                cell.classList.add('black-cell');
            }

            // Клетканын координаталарын сактоо
            cell.dataset.row = row;
            cell.dataset.col = col;

            // Эгер бул клетка учурда тандалган болсо, стилин өзгөртүү
            if (selectedCell && selectedCell.row === row && selectedCell.col === col) {
                cell.classList.add('selected');
            }

            // Фигураны жайгаштыруу
            const pieceSymbol = initialBoard[row][col];
            if (pieceSymbol !== '') {
                cell.innerHTML = `<span class="piece">${pieces[pieceSymbol]}</span>`;
            }

            // Чычкан менен басуу окуясын угуу
            cell.addEventListener('click', onCellClick);
            board.appendChild(cell);
        }
    }
}

// Клетка басылгандагы логика
function onCellClick(e) {
    const cell = e.currentTarget;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    const piece = initialBoard[row][col];

    // 1-КАДАМ: Фигураны тандоо
    if (selectedCell === null) {
        if (piece === '') return; // Бош жерди басса эч нерсе болбойт

        // Оюнчу өзүнүн гана фигураларын тандай алат
        const isWhitePiece = piece === piece.toUpperCase();
        if ((turn === 'white' && !isWhitePiece) || (turn === 'black' && isWhitePiece)) {
            return; 
        }

        selectedCell = { row, col, piece };
        createBoard(); // Тандалган клетканы көрсөтүү үчүн тактаны жаңылоо
    } 
    
    // 2-КАДАМ: Тандалган фигураны жылдыруу (Жүрүш жасоо)
    else {
        const prevRow = selectedCell.row;
        const prevCol = selectedCell.col;

        // Эгер ошол эле фигураны кайра басса, тандоону жокко чыгарат
        if (prevRow === row && prevCol === col) {
            selectedCell = null;
            createBoard();
            return;
        }

        // Базалык жүрүш механикасы: Фигураны жаңы орунга жылдыруу
        initialBoard[row][col] = selectedCell.piece;
        initialBoard[prevRow][prevCol] = '';

        // Кезекти алмаштыруу
        turn = turn === 'white' ? 'black' : 'white';
        statusText.innerText = `Жүрүш: ${turn === 'white' ? 'Актар' : 'Каралар'}`;

        // Абалды баштапкыга келтирүү жана тактаны кайра чийүү
        selectedCell = null;
        createBoard();
    }
}

// Оюнду ишке киргизүү
createBoard();
