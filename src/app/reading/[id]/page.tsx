'use client';
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useReadingStore } from '@/lib/store';
import FanBoard from '@/components/FanBoard';
import CardFace from '@/components/CardFace';
import ErrorBanner from '@/components/ErrorBanner';
import { ArrowLeft, Eye, Copy, Check } from 'lucide-react';

export default function ReadingPage() {
  const params = useParams();
  const router = useRouter();
  const search = useSearchParams();
  const sessionId = params.id as string;

  const hmac = search.get('hmac') || '';
  const spread = (search.get('spread') as 'three' | 'celtic' | 'custom') || 'three';
  const question = decodeURIComponent(search.get('q') || '');
  
  const {
    currentSession,
    isLoading,
    error,
    startSession,
    selectPosition,
    revealCards,
    setInterpretation,
    setLoading,
    setError,
    reset,
  } = useReadingStore();

  const [showInterpretation, setShowInterpretation] = useState(false);
  const [copiedFingerprint, setCopiedFingerprint] = useState(false);

  // 初始化会话（基于URL参数）
  useEffect(() => {
    if (!currentSession && sessionId && hmac) {
      startSession(sessionId, question || '（未提供问题）', spread, hmac);
    }
  }, [currentSession, sessionId, hmac, question, spread, startSession]);

  // 处理选牌
  const handleSelectPosition = (position: number) => {
    if (!currentSession) return;
    selectPosition(position);
  };

  // 处理翻牌
  const handleRevealCards = async () => {
    if (!currentSession) return;

    const selectedArray = Array.from(currentSession.selectedPositions);
    if (selectedArray.length === 0) return;

    try {
      setLoading(true);
      const response = await fetch('/api/session/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: currentSession.sessionId,
          positions: selectedArray,
          hmac: currentSession.hmac,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '选牌失败');
      }

      const data = await response.json();
      revealCards(data.cards);
    } catch (error) {
      console.error('Error revealing cards:', error);
      setError(error instanceof Error ? error.message : '选牌失败');
    } finally {
      setLoading(false);
    }
  };

  // 处理解读
  const handleInterpret = async () => {
    if (!currentSession) return;

    try {
      setLoading(true);
      const response = await fetch('/api/session/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: currentSession.sessionId }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || '解读失败');
      }

      const data = await response.json();
      setInterpretation(data);
      setShowInterpretation(true);
    } catch (error) {
      console.error('Error interpreting:', error);
      setError(error instanceof Error ? error.message : '解读失败');
    } finally {
      setLoading(false);
    }
  };

  const requiredCards = useMemo(() => {
    const needs: Record<'three' | 'celtic' | 'custom', number> = { three: 3, celtic: 10, custom: 3 };
    return needs[spread];
  }, [spread]);

  const selectedCount = currentSession?.selectedPositions.size || 0;
  const canReveal = selectedCount > 0 && !isLoading;
  const canInterpret = currentSession?.revealedCards.length === requiredCards && !isLoading;

  if (!currentSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="text-center text-white">
          <p>正在准备占卜...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <ErrorBanner error={error} onDismiss={() => setError(null)} />
      
      <div className="container mx-auto px-4 py-8">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => { reset(); router.push('/'); }}
            className="flex items-center text白 hover:text-purple-200 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </button>
          
          <div className="text-white text-center">
            <h1 className="text-2xl font-bold mb-2">塔罗占卜</h1>
            <p className="text-purple-200 text-sm max-w-md">{currentSession.question}</p>
          </div>
          
          <div className="w-20"></div>
        </div>

        {/* 选牌阶段 */}
        {!showInterpretation && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="text-center text-white">
              <p className="text-lg mb-2">请选择 {requiredCards} 张牌</p>
              <p className="text-purple-200">已选择 {selectedCount} / {requiredCards} 张</p>
            </div>

            <FanBoard
              count={78}
              selectedPositions={currentSession.selectedPositions}
              onSelect={handleSelectPosition}
              disabled={isLoading}
            />

            <div className="flex justify-center gap-4">
              {canReveal && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRevealCards}
                  disabled={isLoading}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
                >
                  {isLoading ? '翻牌中...' : '翻牌'}
                </motion.button>
              )}
            </div>

            {currentSession.revealedCards.length > 0 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                <h3 className="text-white text-lg mb-4">已翻开的牌</h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {currentSession.revealedCards.map((card, index) => (
                    <CardFace key={index} name={card.name} orientation={card.orientation} imageUrl={card.imageUrl} position={card.position} />
                  ))}
                </div>

                {canInterpret && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleInterpret}
                    disabled={isLoading}
                    className="mt-6 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                  >
                    <Eye className="w-5 h-5 mr-2 inline" />
                    {isLoading ? '生成解读中...' : '生成解读'}
                  </motion.button>
                )}
              </motion.div>
            )}
          </motion.div>
        )}

        {/* 解读阶段 */}
        <AnimatePresence>
          {showInterpretation && currentSession.interpretation && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <h3 className="text-white text-xl font-semibold mb-4">抽到的牌</h3>
                  <div className="space-y-4">
                    {currentSession.revealedCards.map((card, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <CardFace name={card.name} orientation={card.orientation} imageUrl={card.imageUrl} position={card.position} />
                        <div className="text-white">
                          <div className="font-semibold">{card.name}</div>
                          <div className="text-sm text-purple-200">{card.orientation === 'reversed' ? '逆位' : '正位'}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg白/10 backdrop-blur-lg rounded-2xl p-6 border border白/20">
                  <h3 className="text-white text-xl font-semibold mb-4">塔罗解读</h3>
                  <div className="prose prose-invert max-w-none">
                    <div className="text-white leading-relaxed" dangerouslySetInnerHTML={{ __html: currentSession.interpretation.analysis.replace(/\n/g, '<br>') }} />
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/20 text-sm text-purple-200">
                    <p>模型: {currentSession.interpretation.model}</p>
                    <p>Token使用: {currentSession.interpretation.tokensUsed}</p>
                  </div>
                </div>
              </div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <h3 className="text-white text-lg font-semibold mb-4">会话指纹</h3>
                <p className="text-purple-200 text-sm mb-4">此指纹用于验证本次占卜的公平性，您可以保存此指纹用于后续验证。</p>
                <div className="flex items-center space-x-4">
                  <code className="flex-1 bg-black/30 text-green-400 p-3 rounded-lg text-sm font-mono break-all">{currentSession.interpretation.fingerprint}</code>
                  <button onClick={async () => { try { await navigator.clipboard.writeText(currentSession.interpretation!.fingerprint); setCopiedFingerprint(true); setTimeout(() => setCopiedFingerprint(false), 2000); } catch {} }} className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">
                    {copiedFingerprint ? (<><Check className="w-4 h-4 mr-2" />已复制</>) : (<><Copy className="w-4 h-4 mr-2" />复制</>)}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
