export interface TarotCard {
  id: number;
  name: string;
  arcana: 'major' | 'minor';
  suit?: 'wands' | 'cups' | 'swords' | 'pentacles';
  upright_meaning: string;
  reversed_meaning: string;
  image_url: string;
}

export const tarotCards: Record<number, TarotCard> = {
  // Major Arcana (1-22)
  1: {
    id: 1,
    name: "The Fool",
    arcana: "major",
    upright_meaning: "新的开始、冒险、纯真、自发性",
    reversed_meaning: "鲁莽、不负责任、过度冒险",
    image_url: "/cards/major/00-fool.jpg"
  },
  2: {
    id: 2,
    name: "The Magician",
    arcana: "major",
    upright_meaning: "创造力、技能、意志力、自信",
    reversed_meaning: "技能不足、机会浪费、缺乏准备",
    image_url: "/cards/major/01-magician.jpg"
  },
  3: {
    id: 3,
    name: "The High Priestess",
    arcana: "major",
    upright_meaning: "直觉、神秘、内在知识、智慧",
    reversed_meaning: "隐藏的动机、表面性、缺乏深度",
    image_url: "/cards/major/02-priestess.jpg"
  },
  4: {
    id: 4,
    name: "The Empress",
    arcana: "major",
    upright_meaning: "丰饶、母性、创造力、自然",
    reversed_meaning: "过度保护、依赖、缺乏成长",
    image_url: "/cards/major/03-empress.jpg"
  },
  5: {
    id: 5,
    name: "The Emperor",
    arcana: "major",
    upright_meaning: "权威、领导力、控制、稳定",
    reversed_meaning: "专制、僵化、缺乏灵活性",
    image_url: "/cards/major/04-emperor.jpg"
  },
  6: {
    id: 6,
    name: "The Hierophant",
    arcana: "major",
    upright_meaning: "传统、教育、精神指导、制度",
    reversed_meaning: "教条主义、反叛、非传统",
    image_url: "/cards/major/05-hierophant.jpg"
  },
  7: {
    id: 7,
    name: "The Lovers",
    arcana: "major",
    upright_meaning: "爱情、和谐、关系、选择",
    reversed_meaning: "不和谐、价值观冲突、分离",
    image_url: "/cards/major/06-lovers.jpg"
  },
  8: {
    id: 8,
    name: "The Chariot",
    arcana: "major",
    upright_meaning: "胜利、意志力、决心、成功",
    reversed_meaning: "缺乏方向、自我怀疑、失败",
    image_url: "/cards/major/07-chariot.jpg"
  },
  9: {
    id: 9,
    name: "Strength",
    arcana: "major",
    upright_meaning: "内在力量、勇气、耐心、控制",
    reversed_meaning: "自我怀疑、软弱、缺乏信心",
    image_url: "/cards/major/08-strength.jpg"
  },
  10: {
    id: 10,
    name: "The Hermit",
    arcana: "major",
    upright_meaning: "独处、内省、寻找、指导",
    reversed_meaning: "孤独、隔离、缺乏指导",
    image_url: "/cards/major/09-hermit.jpg"
  },
  11: {
    id: 11,
    name: "Wheel of Fortune",
    arcana: "major",
    upright_meaning: "变化、命运、转折点、机会",
    reversed_meaning: "坏运气、阻力、不必要的改变",
    image_url: "/cards/major/10-wheel.jpg"
  },
  12: {
    id: 12,
    name: "Justice",
    arcana: "major",
    upright_meaning: "正义、公平、真理、诚实",
    reversed_meaning: "不公正、偏见、不诚实",
    image_url: "/cards/major/11-justice.jpg"
  },
  13: {
    id: 13,
    name: "The Hanged Man",
    arcana: "major",
    upright_meaning: "牺牲、暂停、新视角、投降",
    reversed_meaning: "停滞、拖延、缺乏进展",
    image_url: "/cards/major/12-hanged.jpg"
  },
  14: {
    id: 14,
    name: "Death",
    arcana: "major",
    upright_meaning: "结束、转变、重生、变化",
    reversed_meaning: "停滞、无法放手、抗拒改变",
    image_url: "/cards/major/13-death.jpg"
  },
  15: {
    id: 15,
    name: "Temperance",
    arcana: "major",
    upright_meaning: "平衡、适度、耐心、和谐",
    reversed_meaning: "不平衡、过度、缺乏耐心",
    image_url: "/cards/major/14-temperance.jpg"
  },
  16: {
    id: 16,
    name: "The Devil",
    arcana: "major",
    upright_meaning: "束缚、物质主义、欲望、阴影",
    reversed_meaning: "释放、克服诱惑、精神自由",
    image_url: "/cards/major/15-devil.jpg"
  },
  17: {
    id: 17,
    name: "The Tower",
    arcana: "major",
    upright_meaning: "突然变化、混乱、启示、破坏",
    reversed_meaning: "避免灾难、恐惧改变、重建",
    image_url: "/cards/major/16-tower.jpg"
  },
  18: {
    id: 18,
    name: "The Star",
    arcana: "major",
    upright_meaning: "希望、信心、目的、更新",
    reversed_meaning: "缺乏信心、失望、悲观",
    image_url: "/cards/major/17-star.jpg"
  },
  19: {
    id: 19,
    name: "The Moon",
    arcana: "major",
    upright_meaning: "直觉、潜意识、恐惧、幻想",
    reversed_meaning: "释放恐惧、隐藏的真相、混乱",
    image_url: "/cards/major/18-moon.jpg"
  },
  20: {
    id: 20,
    name: "The Sun",
    arcana: "major",
    upright_meaning: "成功、喜悦、活力、真理",
    reversed_meaning: "暂时的抑郁、缺乏成功",
    image_url: "/cards/major/19-sun.jpg"
  },
  21: {
    id: 21,
    name: "Judgement",
    arcana: "major",
    upright_meaning: "重生、内在呼唤、释放、判断",
    reversed_meaning: "自我怀疑、拒绝改变",
    image_url: "/cards/major/20-judgement.jpg"
  },
  22: {
    id: 22,
    name: "The World",
    arcana: "major",
    upright_meaning: "完成、整合、成就、旅行",
    reversed_meaning: "缺乏完成、延迟、不完整",
    image_url: "/cards/major/21-world.jpg"
  },

  // Minor Arcana - Wands (23-36)
  23: {
    id: 23,
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "创造力、灵感、欲望、新机会",
    reversed_meaning: "缺乏能量、延迟、缺乏灵感",
    image_url: "/cards/minor/wands/ace.jpg"
  },
  24: {
    id: 24,
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "未来规划、进步、决策、发现",
    reversed_meaning: "缺乏计划、过度分析、恐惧",
    image_url: "/cards/minor/wands/2.jpg"
  },
  25: {
    id: 25,
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "扩展、视野、冒险、企业家精神",
    reversed_meaning: "延迟、挫折、缺乏方向",
    image_url: "/cards/minor/wands/3.jpg"
  },
  26: {
    id: 26,
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "庆祝、和谐、婚姻、家庭",
    reversed_meaning: "缺乏支持、过渡期、家庭冲突",
    image_url: "/cards/minor/wands/4.jpg"
  },
  27: {
    id: 27,
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "竞争、冲突、多样性、挑战",
    reversed_meaning: "避免冲突、尊重差异",
    image_url: "/cards/minor/wands/5.jpg"
  },
  28: {
    id: 28,
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "胜利、成功、公众认可、进步",
    reversed_meaning: "私人成就、缺乏认可、自负",
    image_url: "/cards/minor/wands/6.jpg"
  },
  29: {
    id: 29,
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "挑战、竞争、防御、坚持",
    reversed_meaning: "过度防御、放弃、缺乏准备",
    image_url: "/cards/minor/wands/7.jpg"
  },
  30: {
    id: 30,
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "快速行动、进展、运动、变化",
    reversed_meaning: "延迟、挫折、缺乏方向",
    image_url: "/cards/minor/wands/8.jpg"
  },
  31: {
    id: 31,
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "韧性、勇气、坚持、防御",
    reversed_meaning: "疲惫、防御性、过度谨慎",
    image_url: "/cards/minor/wands/9.jpg"
  },
  32: {
    id: 32,
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "负担、责任、压力、成就",
    reversed_meaning: "无法承受的负担、压力、义务",
    image_url: "/cards/minor/wands/10.jpg"
  },
  33: {
    id: 33,
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "探索、兴奋、自由、冒险",
    reversed_meaning: "缺乏方向、延迟、缺乏动机",
    image_url: "/cards/minor/wands/page.jpg"
  },
  34: {
    id: 34,
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "能量、激情、冒险、冲动",
    reversed_meaning: "愤怒、冲动、缺乏方向",
    image_url: "/cards/minor/wands/knight.jpg"
  },
  35: {
    id: 35,
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "勇气、决心、独立、活力",
    reversed_meaning: "自我中心、过度自信、依赖",
    image_url: "/cards/minor/wands/queen.jpg"
  },
  36: {
    id: 36,
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    upright_meaning: "领导力、远见、企业家精神、魅力",
    reversed_meaning: "冲动、过度控制、缺乏远见",
    image_url: "/cards/minor/wands/king.jpg"
  },

  // Minor Arcana - Cups (37-50)
  37: {
    id: 37,
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "新的感情、创造力、直觉、爱",
    reversed_meaning: "情感损失、缺乏创造力、空虚",
    image_url: "/cards/minor/cups/ace.jpg"
  },
  38: {
    id: 38,
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "伙伴关系、结合、相互吸引、爱",
    reversed_meaning: "分离、不和谐、缺乏和谐",
    image_url: "/cards/minor/cups/2.jpg"
  },
  39: {
    id: 39,
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "庆祝、友谊、创造力、合作",
    reversed_meaning: "过度放纵、群体冲突、孤立",
    image_url: "/cards/minor/cups/3.jpg"
  },
  40: {
    id: 40,
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "冥想、沉思、重新评估、重新连接",
    reversed_meaning: "新的机会、重新参与、觉醒",
    image_url: "/cards/minor/cups/4.jpg"
  },
  41: {
    id: 41,
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "损失、悲伤、自怜、失望",
    reversed_meaning: "接受、前进、寻找新机会",
    image_url: "/cards/minor/cups/5.jpg"
  },
  42: {
    id: 42,
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "怀旧、回忆、纯真、重新连接",
    reversed_meaning: "活在当下、释放过去、成长",
    image_url: "/cards/minor/cups/6.jpg"
  },
  43: {
    id: 43,
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "选择、幻想、想象、机会",
    reversed_meaning: "缺乏选择、混乱、过度思考",
    image_url: "/cards/minor/cups/7.jpg"
  },
  44: {
    id: 44,
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "离开、寻找、放弃、过渡",
    reversed_meaning: "恐惧改变、害怕离开、停滞",
    image_url: "/cards/minor/cups/8.jpg"
  },
  45: {
    id: 45,
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "满足、满足、愿望实现、快乐",
    reversed_meaning: "内在满足、重新评估价值观",
    image_url: "/cards/minor/cups/9.jpg"
  },
  46: {
    id: 46,
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "和谐、婚姻、幸福、家庭",
    reversed_meaning: "家庭冲突、分离、不和谐",
    image_url: "/cards/minor/cups/10.jpg"
  },
  47: {
    id: 47,
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "创意机会、直觉、好奇、可能性",
    reversed_meaning: "新想法、怀疑、缺乏创意",
    image_url: "/cards/minor/cups/page.jpg"
  },
  48: {
    id: 48,
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "浪漫、魅力、想象力、追求",
    reversed_meaning: "过度理想化、不切实际、失望",
    image_url: "/cards/minor/cups/knight.jpg"
  },
  49: {
    id: 49,
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "同情、关怀、情感、直觉",
    reversed_meaning: "内在感受、自我关怀、移情",
    image_url: "/cards/minor/cups/queen.jpg"
  },
  50: {
    id: 50,
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    upright_meaning: "情感平衡、慷慨、外交、智慧",
    reversed_meaning: "冷漠、情绪化、缺乏同情心",
    image_url: "/cards/minor/cups/king.jpg"
  },

  // Minor Arcana - Swords (51-64)
  51: {
    id: 51,
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "突破、清晰、锐利、真理",
    reversed_meaning: "缺乏清晰、混乱、暴力",
    image_url: "/cards/minor/swords/ace.jpg"
  },
  52: {
    id: 52,
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "决策、僵局、平衡、僵持",
    reversed_meaning: "优柔寡断、混乱、释放",
    image_url: "/cards/minor/swords/2.jpg"
  },
  53: {
    id: 53,
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "心痛、悲伤、痛苦、分离",
    reversed_meaning: "恢复、宽恕、重新开始",
    image_url: "/cards/minor/swords/3.jpg"
  },
  54: {
    id: 54,
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "休息、恢复、冥想、和平",
    reversed_meaning: "倦怠、压力、缺乏休息",
    image_url: "/cards/minor/swords/4.jpg"
  },
  55: {
    id: 55,
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "冲突、失败、损失、胜利",
    reversed_meaning: "和解、宽恕、重新开始",
    image_url: "/cards/minor/swords/5.jpg"
  },
  56: {
    id: 56,
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "过渡、离开、前进、改善",
    reversed_meaning: "情感包袱、无法前进、停滞",
    image_url: "/cards/minor/swords/6.jpg"
  },
  57: {
    id: 57,
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "欺骗、策略、秘密、逃避",
    reversed_meaning: "诚实、真相、面对后果",
    image_url: "/cards/minor/swords/7.jpg"
  },
  58: {
    id: 58,
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "限制、孤立、无助、困境",
    reversed_meaning: "释放、自由、新视角",
    image_url: "/cards/minor/swords/8.jpg"
  },
  59: {
    id: 59,
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "焦虑、担忧、恐惧、抑郁",
    reversed_meaning: "释放恐惧、希望、寻求帮助",
    image_url: "/cards/minor/swords/9.jpg"
  },
  60: {
    id: 60,
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "痛苦、失败、结束、背叛",
    reversed_meaning: "恢复、新开始、释放痛苦",
    image_url: "/cards/minor/swords/10.jpg"
  },
  61: {
    id: 61,
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "新想法、好奇心、求知欲、新消息",
    reversed_meaning: "自我表达、所有想法和观点",
    image_url: "/cards/minor/swords/page.jpg"
  },
  62: {
    id: 62,
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "行动、冲动、保护、正义",
    reversed_meaning: "愤怒、冲动、缺乏考虑",
    image_url: "/cards/minor/swords/knight.jpg"
  },
  63: {
    id: 63,
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "独立、诚实、直接、清晰",
    reversed_meaning: "冷酷、严厉、缺乏同情心",
    image_url: "/cards/minor/swords/queen.jpg"
  },
  64: {
    id: 64,
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    upright_meaning: "权威、清晰、诚实、逻辑",
    reversed_meaning: "专制、冷酷、缺乏同情心",
    image_url: "/cards/minor/swords/king.jpg"
  },

  // Minor Arcana - Pentacles (65-78)
  65: {
    id: 65,
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "新的机会、物质繁荣、新的开始",
    reversed_meaning: "错失机会、缺乏规划、物质损失",
    image_url: "/cards/minor/pentacles/ace.jpg"
  },
  66: {
    id: 66,
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "平衡、优先事项、适应、时间管理",
    reversed_meaning: "过度承诺、缺乏平衡、优先事项混乱",
    image_url: "/cards/minor/pentacles/2.jpg"
  },
  67: {
    id: 67,
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "团队合作、协作、建设、技能",
    reversed_meaning: "缺乏团队合作、不协调、技能不足",
    image_url: "/cards/minor/pentacles/3.jpg"
  },
  68: {
    id: 68,
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "安全、储蓄、保护、保守",
    reversed_meaning: "贪婪、紧握、缺乏安全感",
    image_url: "/cards/minor/pentacles/4.jpg"
  },
  69: {
    id: 69,
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "贫困、缺乏、孤立、困难",
    reversed_meaning: "恢复、援助、改善、希望",
    image_url: "/cards/minor/pentacles/5.jpg"
  },
  70: {
    id: 70,
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "慷慨、慈善、给予、接受",
    reversed_meaning: "自私、权力不平衡、依赖",
    image_url: "/cards/minor/pentacles/6.jpg"
  },
  71: {
    id: 71,
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "耐心、长期观点、投资、评估",
    reversed_meaning: "缺乏长期规划、自我怀疑、不耐烦",
    image_url: "/cards/minor/pentacles/7.jpg"
  },
  72: {
    id: 72,
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "技能发展、学徒、重复、改进",
    reversed_meaning: "缺乏雄心、技能发展停滞、倦怠",
    image_url: "/cards/minor/pentacles/8.jpg"
  },
  73: {
    id: 73,
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "独立、自给自足、成功、物质舒适",
    reversed_meaning: "过度依赖、缺乏独立、物质主义",
    image_url: "/cards/minor/pentacles/9.jpg"
  },
  74: {
    id: 74,
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "家庭、传统、财务安全、遗产",
    reversed_meaning: "家庭冲突、财务损失、缺乏传统",
    image_url: "/cards/minor/pentacles/10.jpg"
  },
  75: {
    id: 75,
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "新机会、学习、实践、消息",
    reversed_meaning: "缺乏进步、拖延、缺乏机会",
    image_url: "/cards/minor/pentacles/page.jpg"
  },
  76: {
    id: 76,
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "勤奋、耐心、实用、责任",
    reversed_meaning: "懒惰、缺乏雄心、不负责任",
    image_url: "/cards/minor/pentacles/knight.jpg"
  },
  77: {
    id: 77,
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "实用、家庭导向、繁荣、关怀",
    reversed_meaning: "工作生活不平衡、自我忽视",
    image_url: "/cards/minor/pentacles/queen.jpg"
  },
  78: {
    id: 78,
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    upright_meaning: "繁荣、成功、实用、安全",
    reversed_meaning: "贪婪、物质主义、缺乏远见",
    image_url: "/cards/minor/pentacles/king.jpg"
  }
};

export default tarotCards;
