import { getPieceSymbol } from '@/lib/chess-utils';

interface PromotionModalProps {
  isOpen: boolean;
  currentPlayer: 'w' | 'b';
  onPromote: (piece: 'q' | 'r' | 'b' | 'n') => void;
}

export default function PromotionModal({ isOpen, currentPlayer, onPromote }: PromotionModalProps) {
  if (!isOpen) return null;

  const promotionPieces: Array<{ piece: 'q' | 'r' | 'b' | 'n'; name: string }> = [
    { piece: 'q', name: 'QUEEN' },
    { piece: 'r', name: 'ROOK' },
    { piece: 'b', name: 'BISHOP' },
    { piece: 'n', name: 'KNIGHT' },
  ];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
      data-testid="promotion-modal"
    >
      <div className="border-2 border-cyber-cyan cyber-glow p-8 bg-black rounded-lg">
        <h3 className="text-2xl font-bold mb-6 text-center cyber-text-glow">
          UNIT EVOLUTION
        </h3>
        <p className="text-center mb-6 opacity-80">
          Select enhanced unit configuration:
        </p>
        <div className="flex gap-4 justify-center">
          {promotionPieces.map(({ piece, name }) => (
            <button
              key={piece}
              onClick={() => onPromote(piece)}
              className="border border-cyber-cyan cyber-glow hover:cyber-glow-intense p-4 rounded transition-all duration-300 bg-transparent"
              data-testid={`promotion-${piece}`}
            >
              <div className={`w-16 h-16 flex items-center justify-center text-4xl text-cyber-cyan ${
                currentPlayer === 'b' ? 'opacity-70' : 'opacity-100'
              }`}>
                {getPieceSymbol(piece, currentPlayer)}
              </div>
              <div className="text-xs mt-2 font-cyber">{name}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
