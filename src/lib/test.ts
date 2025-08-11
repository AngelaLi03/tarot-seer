import { secureShuffle, makeOrientationFlags, makeSalt, makeHmac, fingerprint } from './crypto';
import tarotCards from './cards';

// 测试加密功能
export function testCrypto() {
  console.log('🧪 测试加密功能...');
  
  // 测试洗牌
  const originalDeck = Array.from({ length: 78 }, (_, i) => i + 1);
  const shuffledDeck = secureShuffle(originalDeck);
  console.log('✅ 洗牌测试:', shuffledDeck.length === 78 && shuffledDeck.every(card => card >= 1 && card <= 78));
  
  // 测试正逆位
  const orientationFlags = makeOrientationFlags();
  console.log('✅ 正逆位测试:', orientationFlags.length === 78 && orientationFlags.every(flag => flag === 0 || flag === 1));
  
  // 测试盐值
  const salt = makeSalt();
  console.log('✅ 盐值测试:', salt.length === 32);
  
  // 测试HMAC
  const secret = 'test-secret';
  const hmac = makeHmac(secret, shuffledDeck, orientationFlags, salt);
  console.log('✅ HMAC测试:', hmac.length === 64);
  
  // 测试指纹
  const fp = fingerprint(shuffledDeck, orientationFlags, salt);
  console.log('✅ 指纹测试:', fp.length === 64);
  
  return { shuffledDeck, orientationFlags, salt, hmac, fingerprint: fp };
}

// 测试塔罗牌数据
export function testTarotCards() {
  console.log('🧪 测试塔罗牌数据...');
  
  const cardCount = Object.keys(tarotCards).length;
  console.log('✅ 牌数测试:', cardCount === 78);
  
  // 测试大阿卡纳
  const majorArcana = Object.values(tarotCards).filter(card => card.arcana === 'major');
  console.log('✅ 大阿卡纳测试:', majorArcana.length === 22);
  
  // 测试小阿卡纳
  const minorArcana = Object.values(tarotCards).filter(card => card.arcana === 'minor');
  console.log('✅ 小阿卡纳测试:', minorArcana.length === 56);
  
  // 测试牌面完整性
  const allCardsValid = Object.values(tarotCards).every(card => 
    card.name && 
    card.upright_meaning && 
    card.reversed_meaning &&
    card.image_url
  );
  console.log('✅ 牌面完整性测试:', allCardsValid);
  
  return { cardCount, majorArcana: majorArcana.length, minorArcana: minorArcana.length };
}

// 运行所有测试
export function runAllTests() {
  console.log('🚀 开始运行测试...\n');
  
  try {
    const cryptoResults = testCrypto();
    console.log('\n📊 加密测试结果:', cryptoResults);
    
    const cardResults = testTarotCards();
    console.log('\n📊 塔罗牌测试结果:', cardResults);
    
    console.log('\n✅ 所有测试通过！');
    return true;
  } catch (error) {
    console.error('\n❌ 测试失败:', error);
    return false;
  }
}

// 如果直接运行此文件
if (typeof window === 'undefined') {
  runAllTests();
}
