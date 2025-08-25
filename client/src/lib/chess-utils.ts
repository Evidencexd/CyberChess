export function getSquarePosition(row: number, col: number): string {
  return String.fromCharCode(97 + col) + (8 - row);
}

export function getPieceSymbol(type: string, color: 'w' | 'b'): string {
  const pieceSymbols: Record<string, Record<string, string>> = {
    'K': { 'w': '♔', 'b': '♚' },
    'Q': { 'w': '♕', 'b': '♛' },
    'R': { 'w': '♖', 'b': '♜' },
    'B': { 'w': '♗', 'b': '♝' },
    'N': { 'w': '♘', 'b': '♞' },
    'P': { 'w': '♙', 'b': '♟' },
    'k': { 'w': '♔', 'b': '♚' },
    'q': { 'w': '♕', 'b': '♛' },
    'r': { 'w': '♖', 'b': '♜' },
    'b': { 'w': '♗', 'b': '♝' },
    'n': { 'w': '♘', 'b': '♞' },
    'p': { 'w': '♙', 'b': '♟' }
  };

  return pieceSymbols[type]?.[color] || '?';
}

export function isLightSquare(row: number, col: number): boolean {
  return (row + col) % 2 === 0;
}

export function squareToCoordinates(square: string): [number, number] {
  const file = square.charCodeAt(0) - 97; // a=0, b=1, etc.
  const rank = parseInt(square[1]) - 1; // 1=0, 2=1, etc.
  return [7 - rank, file]; // Convert to board array indices
}

export function coordinatesToSquare(row: number, col: number): string {
  return String.fromCharCode(97 + col) + (8 - row);
}
