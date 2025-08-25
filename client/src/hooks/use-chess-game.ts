import { useState, useCallback, useMemo } from 'react';
import { Chess } from 'chess.js';
import { getPieceSymbol } from '@/lib/chess-utils';

export interface MoveHistoryEntry {
  turn: number;
  move: string;
  color: 'w' | 'b';
}

export interface CapturedPieces {
  white: string[];
  black: string[];
}

export interface GameStatus {
  message: string;
  description: string;
  isGameOver: boolean;
}

export interface PendingPromotion {
  from: string;
  to: string;
}

export function useChessGame() {
  const [game, setGame] = useState(() => new Chess());
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [moveHistory, setMoveHistory] = useState<MoveHistoryEntry[]>([]);
  const [capturedPieces, setCapturedPieces] = useState<CapturedPieces>({
    white: [],
    black: []
  });
  const [currentTurn, setCurrentTurn] = useState(1);
  const [isPromotionModalOpen, setIsPromotionModalOpen] = useState(false);
  const [pendingPromotion, setPendingPromotion] = useState<PendingPromotion | null>(null);

  const validMoves = useMemo(() => {
    if (!selectedSquare) return [];
    return game.moves({ square: selectedSquare as any, verbose: true }).map(move => move.to);
  }, [game, selectedSquare]);

  const gameStatus = useMemo((): GameStatus => {
    if (game.isCheckmate()) {
      const winner = game.turn() === 'w' ? 'Black' : 'White';
      return {
        message: `${winner} wins by checkmate!`,
        description: 'Game Over - Holographic victory achieved',
        isGameOver: true
      };
    } else if (game.isDraw()) {
      return {
        message: 'Draw - Stalemate detected',
        description: 'Tactical equilibrium achieved',
        isGameOver: true
      };
    } else if (game.isCheck()) {
      const player = game.turn() === 'w' ? 'White' : 'Black';
      return {
        message: `${player} in check!`,
        description: 'Critical system threat detected',
        isGameOver: false
      };
    } else {
      const player = game.turn() === 'w' ? 'White' : 'Black';
      return {
        message: `${player} to move`,
        description: 'Awaiting tactical input...',
        isGameOver: false
      };
    }
  }, [game]);

  const makeMove = useCallback((moveOptions: { from: string; to: string; promotion?: string }) => {
    const newGame = new Chess(game.fen());
    const move = newGame.move(moveOptions);
    
    if (move) {
      // Handle captured pieces
      if (move.captured) {
        const capturedPiece = getPieceSymbol(move.captured, move.color === 'w' ? 'b' : 'w');
        setCapturedPieces(prev => ({
          ...prev,
          [move.color === 'w' ? 'black' : 'white']: [
            ...prev[move.color === 'w' ? 'black' : 'white'],
            capturedPiece
          ]
        }));
      }

      // Add to move history
      const newMoveEntry: MoveHistoryEntry = {
        turn: currentTurn,
        move: move.san,
        color: move.color
      };

      setMoveHistory(prev => [...prev, newMoveEntry]);
      
      if (newGame.turn() === 'w') {
        setCurrentTurn(prev => prev + 1);
      }

      setGame(newGame);
      setSelectedSquare(null);
      return true;
    }
    return false;
  }, [game, currentTurn]);

  const handleSquareClick = useCallback((clickedSquare: string) => {
    if (selectedSquare === clickedSquare) {
      // Deselect if clicking the same square
      setSelectedSquare(null);
      return;
    }

    if (selectedSquare) {
      // Try to make a move
      const piece = game.get(selectedSquare as any);
      
      // Check for pawn promotion
      if (piece && piece.type === 'p' && 
          ((piece.color === 'w' && clickedSquare[1] === '8') || 
           (piece.color === 'b' && clickedSquare[1] === '1'))) {
        setPendingPromotion({ from: selectedSquare, to: clickedSquare });
        setIsPromotionModalOpen(true);
        return;
      }

      const moveSuccessful = makeMove({ from: selectedSquare, to: clickedSquare });
      if (!moveSuccessful) {
        // If move failed, try to select the clicked square instead
        const piece = game.get(clickedSquare as any);
        if (piece && piece.color === game.turn()) {
          setSelectedSquare(clickedSquare);
        } else {
          setSelectedSquare(null);
        }
      }
    } else {
      // Select a piece
      const piece = game.get(clickedSquare as any);
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(clickedSquare);
      }
    }
  }, [game, selectedSquare, makeMove]);

  const handlePromotion = useCallback((promotionPiece: 'q' | 'r' | 'b' | 'n') => {
    if (pendingPromotion) {
      makeMove({
        from: pendingPromotion.from,
        to: pendingPromotion.to,
        promotion: promotionPiece
      });
      setPendingPromotion(null);
      setIsPromotionModalOpen(false);
    }
  }, [pendingPromotion, makeMove]);

  const resetGame = useCallback(() => {
    const newGame = new Chess();
    setGame(newGame);
    setSelectedSquare(null);
    setCurrentTurn(1);
    setMoveHistory([]);
    setCapturedPieces({ white: [], black: [] });
    setPendingPromotion(null);
    setIsPromotionModalOpen(false);
  }, []);

  const undoMove = useCallback(() => {
    const newGame = new Chess(game.fen());
    const lastMove = newGame.undo();
    
    if (lastMove) {
      // Remove from move history
      setMoveHistory(prev => prev.slice(0, -1));
      
      // Handle captured piece restoration
      if (lastMove.captured) {
        const capturedPiece = getPieceSymbol(lastMove.captured, lastMove.color === 'w' ? 'b' : 'w');
        setCapturedPieces(prev => {
          const capturedArray = [...prev[lastMove.color === 'w' ? 'black' : 'white']];
          const index = capturedArray.lastIndexOf(capturedPiece);
          if (index > -1) {
            capturedArray.splice(index, 1);
          }
          return {
            ...prev,
            [lastMove.color === 'w' ? 'black' : 'white']: capturedArray
          };
        });
      }

      if (newGame.turn() === 'w') {
        setCurrentTurn(prev => prev - 1);
      }

      setGame(newGame);
      setSelectedSquare(null);
    }
  }, [game]);

  return {
    game,
    selectedSquare,
    validMoves,
    gameStatus,
    moveHistory,
    capturedPieces,
    currentTurn,
    isPromotionModalOpen,
    pendingPromotion,
    handleSquareClick,
    resetGame,
    undoMove,
    handlePromotion,
  };
}
