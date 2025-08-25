import { getPieceSymbol } from '@/lib/chess-utils';

interface ChessPieceProps {
  type: string;
  color: 'w' | 'b';
  isSelected?: boolean;
}

export default function ChessPiece({ type, color, isSelected = false }: ChessPieceProps) {
  const symbol = getPieceSymbol(type, color);
  
  return (
    <div
      className={`chess-piece text-4xl text-cyber-cyan select-none ${
        color === 'b' ? 'opacity-70' : 'opacity-100'
      } ${isSelected ? 'scale-110' : ''}`}
      data-testid={`piece-${type}-${color}`}
    >
      {symbol}
    </div>
  );
}
