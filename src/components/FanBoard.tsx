'use client';
import { motion } from 'framer-motion';
import CardBack from './CardBack';

interface FanBoardProps {
  count: number;
  selectedPositions: Set<number>;
  onSelect: (position: number) => void;
  disabled?: boolean;
}

export default function FanBoard({ count, selectedPositions, onSelect, disabled = false }: FanBoardProps) {
  const cards = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* 洗牌动画容器 */}
      <motion.div 
        className="flex flex-wrap gap-2 justify-center items-center p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {cards.map((position) => {
          // 计算扇形角度，让卡牌呈现扇形分布
          const centerIndex = count / 2;
          const distanceFromCenter = position - centerIndex;
          const angle = distanceFromCenter * 0.8; // 每张牌的角度差
          
          return (
            <motion.div
              key={position}
              initial={{ 
                opacity: 0, 
                scale: 0.8,
                rotate: angle,
                y: 20
              }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                rotate: angle,
                y: 0
              }}
              transition={{ 
                duration: 0.3,
                delay: position * 0.02, // 依次出现
                ease: "easeOut"
              }}
              className="inline-block"
            >
              <CardBack
                position={position}
                isSelected={selectedPositions.has(position)}
                onSelect={onSelect}
                disabled={disabled}
              />
            </motion.div>
          );
        })}
      </motion.div>

      {/* 选择提示 */}
      <div className="text-center mt-4 text-gray-600 text-sm">
        点击卡牌选择位置
      </div>
    </div>
  );
}
