import { Chess } from 'chess.js';
import ChessPiece from './chess-piece';
import { getSquarePosition } from '@/lib/chess-utils';

interface ChessBoardProps {
  game: Chess;
  selectedSquare: string | null;
  validMoves: string[];
  onSquareClick: (square: string) => void;
}

export default function ChessBoard({ game, selectedSquare, validMoves, onSquareClick }: ChessBoardProps) {
  const board = game.board();

  const renderSquare = (row: number, col: number) => {
    const square = getSquarePosition(row, col);
    const piece = board[row][col];
    const isLight = (row + col) % 2 === 0;
    const isSelected = selectedSquare === square;
    const isValidMove = validMoves.includes(square);

    let squareClass = `w-16 h-16 flex items-center justify-center cursor-pointer transition-all duration-300 `;
    squareClass += isLight ? 'board-square-light ' : 'board-square-dark ';
    
    if (isSelected) {
      squareClass += 'selected-square ';
    } else if (isValidMove) {
      squareClass += 'valid-move ';
    }

    return (
      <div
        key={square}
        className={squareClass}
        data-square={square}
        onClick={() => onSquareClick(square)}
        data-testid={`square-${square}`}
      >
        {piece && (
          <ChessPiece
            type={piece.type}
            color={piece.color}
            isSelected={isSelected}
          />
        )}
      </div>
    );
  };

  return (
    <div 
      className="grid grid-cols-8 gap-0 bg-black rounded"
      data-testid="chess-board"
    >
      {Array.from({ length: 8 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => renderSquare(row, col))
      )}
    </div>
  );
}
