'use client';
import { motion } from 'framer-motion';

interface CardBackProps {
  position: number;
  isSelected: boolean;
  onSelect: (position: number) => void;
  disabled?: boolean;
}

export default function CardBack({ position, isSelected, onSelect, disabled = false }: CardBackProps) {
  return (
    <motion.button
      aria-label={`Card position ${position}${isSelected ? ', selected' : ''}`}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || isSelected}
      onClick={() => onSelect(position)}
      className={`
        relative w-16 h-28 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-800 
        shadow-lg border-2 transition-all duration-200
        ${isSelected 
          ? 'border-yellow-400 shadow-yellow-400/50 opacity-60' 
          : 'border-purple-400 hover:border-purple-300'
        }
        ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}
      `}
      style={{
        backgroundImage: `
          radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%),
          linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)
        `
      }}
    >
      {/* 卡牌装饰图案 */}
      <div className="absolute inset-2 border border-white/20 rounded-lg">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-8 border-2 border-white/30 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white/20 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* 位置编号 */}
      <div className="absolute bottom-1 left-1 text-xs text-white/60 font-mono">
        {position}
      </div>
    </motion.button>
  );
}
