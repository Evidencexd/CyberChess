import { CapturedPieces, MoveHistoryEntry } from '@/hooks/use-chess-game';

interface GameSidebarProps {
  capturedPieces: CapturedPieces;
  moveHistory: MoveHistoryEntry[];
  currentTurn: number;
  onUndo: () => void;
  onReset: () => void;
}

export default function GameSidebar({ 
  capturedPieces, 
  moveHistory, 
  currentTurn, 
  onUndo,
  onReset 
}: GameSidebarProps) {
  const renderMoveHistory = () => {
    const moves: JSX.Element[] = [];
    
    for (let i = 0; i < moveHistory.length; i += 2) {
      const whiteMove = moveHistory[i];
      const blackMove = moveHistory[i + 1];
      const moveNumber = Math.floor(i / 2) + 1;

      moves.push(
        <div key={moveNumber} className="flex justify-between text-sm">
          <span className="opacity-60">{moveNumber}.</span>
          <span className="text-cyber-cyan">{whiteMove?.move || ''}</span>
          <span className={`w-16 ${blackMove ? 'text-cyber-cyan opacity-70' : ''}`}>
            {blackMove?.move || ''}
          </span>
        </div>
      );
    }

    return moves;
  };

  return (
    <div className="flex flex-col gap-6 min-w-[300px]">
      {/* Captured Pieces */}
      <div className="border border-cyber-cyan cyber-glow p-4 rounded bg-black bg-opacity-50">
        <h3 className="text-lg font-bold mb-4 text-center">CAPTURED UNITS</h3>
        <div className="space-y-4">
          <div>
            <div className="text-sm opacity-80 mb-2">White Captured:</div>
            <div 
              className="flex flex-wrap gap-1 min-h-[40px] border border-cyber-cyan border-opacity-30 p-2 rounded"
              data-testid="captured-white"
            >
              {capturedPieces.white.map((piece, index) => (
                <span
                  key={index}
                  className="text-cyber-cyan text-lg"
                  style={{ filter: 'drop-shadow(0 0 5px rgba(0, 255, 240, 0.5))' }}
                >
                  {piece}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm opacity-80 mb-2">Black Captured:</div>
            <div 
              className="flex flex-wrap gap-1 min-h-[40px] border border-cyber-cyan border-opacity-30 p-2 rounded"
              data-testid="captured-black"
            >
              {capturedPieces.black.map((piece, index) => (
                <span
                  key={index}
                  className="text-cyber-cyan text-lg opacity-70"
                  style={{ filter: 'drop-shadow(0 0 5px rgba(0, 255, 240, 0.5))' }}
                >
                  {piece}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Move History */}
      <div className="border border-cyber-cyan cyber-glow p-4 rounded bg-black bg-opacity-50 flex-1">
        <h3 className="text-lg font-bold mb-4 text-center">MOVE LOG</h3>
        <div 
          className="text-sm space-y-1 max-h-80 overflow-y-auto"
          data-testid="move-history"
        >
          {renderMoveHistory()}
        </div>
      </div>

      {/* Game Controls */}
      <div className="border border-cyber-cyan cyber-glow p-4 rounded bg-black bg-opacity-50">
        <h3 className="text-lg font-bold mb-4 text-center">SYSTEMS</h3>
        <div className="space-y-2">
          <button
            onClick={onUndo}
            className="w-full px-4 py-2 border border-cyber-cyan border-opacity-50 hover:border-opacity-100 hover:cyber-glow transition-all duration-300 rounded bg-transparent text-sm font-cyber"
            data-testid="button-undo-move"
          >
            UNDO MOVE
          </button>
          <div className="text-xs opacity-60 mt-4 space-y-1">
            <div>Turn: <span data-testid="turn-display">{currentTurn}</span></div>
            <div>Mode: Holographic Combat</div>
          </div>
        </div>
      </div>
    </div>
  );
}
