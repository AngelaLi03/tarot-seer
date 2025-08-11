'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CardFaceProps {
  name: string;
  orientation: 'upright' | 'reversed';
  imageUrl: string;
  position: number;
  onRevealComplete?: () => void;
}

export default function CardFace({ 
  name, 
  orientation, 
  imageUrl, 
  position, 
  onRevealComplete 
}: CardFaceProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRevealed(true);
      onRevealComplete?.();
    }, 500);

    return () => clearTimeout(timer);
  }, [onRevealComplete]);

  return (
    <motion.div
      initial={{ rotateY: 0, scale: 1 }}
      animate={{ 
        rotateY: isRevealed ? 180 : 0,
        scale: isRevealed ? 1.05 : 1,
        y: isRevealed ? -12 : 0
      }}
      transition={{ 
        duration: 0.8, 
        ease: "easeInOut",
        scale: { delay: 0.4, duration: 0.3 },
        y: { delay: 0.4, duration: 0.3 }
      }}
      className="relative w-20 h-32 rounded-xl shadow-xl"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* 卡牌正面 */}
      <div 
        className="absolute inset-0 w-full h-full rounded-xl bg-white border-2 border-gray-200 overflow-hidden"
        style={{ 
          transform: `rotateY(${isRevealed ? 180 : 0}deg)`,
          backfaceVisibility: 'hidden'
        }}
      >
        {/* 卡牌图片占位符 */}
        <div className="w-full h-full bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
          <div className="text-center p-2">
            <div className="text-xs font-semibold text-gray-700 mb-1">
              {name}
            </div>
            <div className="text-xs text-gray-500">
              {orientation === 'reversed' ? '逆位' : '正位'}
            </div>
          </div>
        </div>
        
        {/* 位置标识 */}
        <div className="absolute top-1 left-1 bg-white/80 rounded px-1 text-xs font-mono text-gray-600">
          {position}
        </div>
        
        {/* 正逆位标识 */}
        <div className={`absolute top-1 right-1 px-1 rounded text-xs font-medium ${
          orientation === 'reversed' 
            ? 'bg-red-100 text-red-700' 
            : 'bg-green-100 text-green-700'
        }`}>
          {orientation === 'reversed' ? '逆' : '正'}
        </div>
      </div>

      {/* 卡牌背面（翻转时显示） */}
      <div 
        className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-purple-600 to-indigo-800"
        style={{ 
          transform: `rotateY(${isRevealed ? 0 : 180}deg)`,
          backfaceVisibility: 'hidden'
        }}
      >
        <div className="absolute inset-2 border border-white/20 rounded-lg">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 border-2 border-white/30 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white/20 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
