'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Sparkles, Moon, Star, Zap } from 'lucide-react';

export default function HomePage() {
  const [question, setQuestion] = useState('');
  const [spread, setSpread] = useState<'three' | 'celtic' | 'custom'>('three');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const spreadOptions = [
    {
      id: 'three' as const,
      name: '三张牌',
      description: '过去、现在、未来',
      icon: Star,
      color: 'from-blue-500 to-purple-600',
    },
    {
      id: 'celtic' as const,
      name: '凯尔特十字',
      description: '深度解读，十张牌',
      icon: Moon,
      color: 'from-purple-500 to-pink-600',
    },
    {
      id: 'custom' as const,
      name: '自定义',
      description: '灵活选择',
      icon: Zap,
      color: 'from-green-500 to-teal-600',
    },
  ];

  const handleStartReading = async () => {
    if (!question.trim()) {
      alert('请输入您的问题');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/session/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: question.trim(),
          spread,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '创建会话失败');
      }

      const data = await response.json();
      router.push(`/reading/${data.session_id}?hmac=${data.hmac}&spread=${spread}&q=${encodeURIComponent(question.trim())}`);
    } catch (error) {
      console.error('Error starting reading:', error);
      alert(error instanceof Error ? error.message : '创建会话失败');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="container mx-auto px-4 py-16">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-yellow-400 mr-3" />
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              Tarot Seer
            </h1>
            <Sparkles className="w-8 h-8 text-yellow-400 ml-3" />
          </div>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            真实流程塔罗占卜，可验证洗牌，用户亲手选牌
          </p>
        </motion.div>

        {/* 主要内容 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          {/* 问题输入 */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-4">您的问题</h2>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="请详细描述您想要占卜的问题..."
              className="w-full h-32 p-4 bg-white/20 border border-white/30 rounded-lg text-white placeholder-purple-200 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
            />
          </div>

          {/* 展开法选择 */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
            <h2 className="text-2xl font-semibold text-white mb-6">选择展开法</h2>
            <div className="grid gap-4">
              {spreadOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSpread(option.id)}
                    className={`
                      p-4 rounded-xl border-2 transition-all duration-200 text-left
                      ${spread === option.id
                        ? 'border-purple-400 bg-gradient-to-r ' + option.color + ' text-white'
                        : 'border-white/30 bg-white/10 text-white hover:border-white/50'
                      }
                    `}
                  >
                    <div className="flex items-center">
                      <Icon className="w-6 h-6 mr-3" />
                      <div>
                        <div className="font-semibold">{option.name}</div>
                        <div className="text-sm opacity-80">{option.description}</div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 开始按钮 */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStartReading}
            disabled={isLoading || !question.trim()}
            className={`
              w-full py-4 px-8 rounded-xl text-xl font-semibold transition-all duration-200
              ${isLoading || !question.trim()
                ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl'
              }
            `}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                正在洗牌...
              </div>
            ) : (
              '开始占卜'
            )}
          </motion.button>
        </motion.div>

        {/* 特性说明 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="text-center text-white/80">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6 text-purple-300" />
            </div>
            <h3 className="font-semibold mb-2">可验证洗牌</h3>
            <p className="text-sm">加密安全，提供HMAC指纹验证</p>
          </div>
          <div className="text-center text-white/80">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Moon className="w-6 h-6 text-purple-300" />
            </div>
            <h3 className="font-semibold mb-2">亲手选牌</h3>
            <p className="text-sm">用户自行点击选择，完全自主</p>
          </div>
          <div className="text-center text-white/80">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-purple-300" />
            </div>
            <h3 className="font-semibold mb-2">AI解读</h3>
            <p className="text-sm">基于OpenAI的专业塔罗解读</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
