import { useEffect } from "react";
import ChessBoard from "@/components/chess-board";
import GameSidebar from "@/components/game-sidebar";
import PromotionModal from "@/components/promotion-modal";
import { useChessGame } from "@/hooks/use-chess-game";

export default function ChessGame() {
  const {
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
  } = useChessGame();

  useEffect(() => {
    document.title = "Cyberpunk Chess - Holographic Edition";
  }, []);

  return (
    <div className="min-h-screen font-cyber text-cyber-cyan overflow-hidden" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)'}}>
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="flex gap-8 max-w-7xl w-full">
          {/* Main Chess Board Section */}
          <div className="flex flex-col items-center flex-1">
            {/* Game Title */}
            <h1 
              className="text-4xl font-bold mb-6 text-center cyber-glow cyber-text-glow"
              data-testid="game-title"
            >
              CHESS NEXUS
            </h1>
            
            {/* Chess Board Container */}
            <div className="relative">
              <div className="border-2 border-cyber-cyan cyber-glow p-2 bg-black rounded-lg">
                <ChessBoard
                  game={game}
                  selectedSquare={selectedSquare}
                  validMoves={validMoves}
                  onSquareClick={handleSquareClick}
                />
              </div>
            </div>

            {/* Game Status */}
            <div className="mt-6 text-center">
              <div 
                className={`text-xl font-bold cyber-glow mb-2 ${
                  gameStatus.isGameOver ? 'cyber-pulse' : ''
                }`}
                data-testid="game-status"
              >
                {gameStatus.message}
              </div>
              <div 
                className="text-sm opacity-80"
                data-testid="game-message"
              >
                {gameStatus.description}
              </div>
              <button 
                onClick={resetGame}
                className="mt-4 px-6 py-2 border border-cyber-cyan cyber-glow hover:cyber-glow-intense transition-all duration-300 rounded bg-transparent font-cyber"
                data-testid="button-reset-game"
              >
                NEW GAME
              </button>
            </div>
          </div>

          {/* Game Sidebar */}
          <GameSidebar
            capturedPieces={capturedPieces}
            moveHistory={moveHistory}
            currentTurn={currentTurn}
            onUndo={undoMove}
            onReset={resetGame}
          />
        </div>
      </div>

      {/* Pawn Promotion Modal */}
      <PromotionModal
        isOpen={isPromotionModalOpen}
        currentPlayer={game.turn()}
        onPromote={handlePromotion}
      />
    </div>
  );
}
