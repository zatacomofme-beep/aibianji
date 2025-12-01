// --- 预设数据库 ---
export const INITIAL_ACTORS = [
  {
    id: 'genz_girl', name: 'Lily', age: '22', gender: 'Female', country: 'USA',
    style: '邻家女孩感，淡妆，凌乱丸子头，轻微雀斑',
    clothing: '灰色Oversize卫衣 (棉质纹理)',
    icon: '👧', description: '22岁，USA，女',
    dna_prompt_en: 'A 22-year-old USA Female named Lily. Appearance: Natural "girl next door" look, messy blonde bun, light freckles. Wearing: Grey oversized hoodie (cotton texture). *Constraint: Maintain consistent appearance.*'
  },
  {
    id: 'tech_guy', name: 'David', age: '28', gender: 'Male', country: 'China',
    style: '五官立体，黑色短发，戴银边眼镜',
    clothing: '黑色高领毛衣 (羊毛质感)',
    icon: '🤓', description: '28岁，China，男',
    dna_prompt_en: 'A 28-year-old China Male named David. Appearance: Sharp features, short black hair, wearing thin silver glasses. Wearing: Sleek black turtleneck sweater. *Constraint: Maintain consistent appearance.*'
  }
];

export const STYLE_PRESETS = [
  { id: 'tiktok_vlog', name: 'TikTok自拍 / Vlog风格', prompt_modifier_en: 'Vertical 9:16, TikTok UGC style.', env_modifier_zh: '家庭办公桌背景，柔和环形灯光。' },
  { id: 'cinematic', name: '高端TVC广告风格', prompt_modifier_en: 'Cinematic 16:9, High-end commercial style.', env_modifier_zh: '专业摄影棚背景，戏剧性轮廓光。' },
  { id: 'lifestyle', name: '生活方式 (Ins风)', prompt_modifier_en: 'Vertical 9:16, Instagram Reel style.', env_modifier_zh: '温馨客厅，清晨阳光，审美装饰。' }
];

export const EMOTION_PRESETS = [
  { id: 'enthusiastic', name: '激情/亢奋', prompt_en: 'High energy' },
  { id: 'empathetic', name: '共情/治愈', prompt_en: 'Soft facial expressions' },
  { id: 'professional', name: '严肃/专业', prompt_en: 'Confident gaze' },
  { id: 'humorous', name: '幽默/搞怪', prompt_en: 'Playful smirk' }
];

export const VOICE_PRESETS = [
  { id: 'fast_excited', name: '语速快 - 激动种草', audio_prompt_en: 'Fast-paced, high pitch' },
  { id: 'slow_soothing', name: '语速慢 - 温柔治愈', audio_prompt_en: 'Slow-paced, soft breathy voice' },
  { id: 'medium_pro', name: '语速中 - 清晰专业', audio_prompt_en: 'Medium-paced, articulate' }
];

export const NEGATIVE_PROMPTS = [
  // 红色系 - 严重画质问题
  { id: 'blur', label: '模糊/失焦', value_en: 'blurry, out of focus', color: 'red' },
  { id: 'distortion', label: '画面变形', value_en: 'distorted, bad anatomy', color: 'red' },
  { id: 'low_quality', label: '低质量', value_en: 'low quality, poor quality', color: 'red' },
  { id: 'pixelated', label: '像素化', value_en: 'pixelated, low resolution', color: 'red' },
  
  // 橙色系 - 水印与文字
  { id: 'text', label: '多余水印', value_en: 'watermark, text overlay', color: 'orange' },
  { id: 'logo', label: 'Logo标识', value_en: 'logo, brand mark', color: 'orange' },
  { id: 'subtitle', label: '字幕文字', value_en: 'subtitle, caption text', color: 'orange' },
  
  // 黄色系 - 光线与色彩问题
  { id: 'overexposed', label: '过度曝光', value_en: 'overexposed, too bright', color: 'yellow' },
  { id: 'underexposed', label: '曝光不足', value_en: 'underexposed, too dark', color: 'yellow' },
  { id: 'color_cast', label: '色彩失真', value_en: 'color cast, wrong colors', color: 'yellow' },
  { id: 'noise', label: '画面噪点', value_en: 'noise, grainy', color: 'yellow' },
  
  // 绿色系 - 多余元素
  { id: 'extra_objects', label: '多余物品', value_en: 'extra objects, cluttered', color: 'green' },
  { id: 'people', label: '多余人物', value_en: 'extra people, crowd', color: 'green' },
  { id: 'background_mess', label: '背景杂乱', value_en: 'messy background, cluttered', color: 'green' },
  
  // 蓝色系 - 人物问题
  { id: 'bad_hands', label: '手部畸形', value_en: 'bad hands, missing fingers', color: 'blue' },
  { id: 'bad_face', label: '面部崩坏', value_en: 'bad face, poorly drawn face', color: 'blue' },
  { id: 'bad_eyes', label: '眼睛异常', value_en: 'bad eyes, crossed eyes', color: 'blue' },
  { id: 'bad_proportions', label: '比例失调', value_en: 'bad proportions, deformed body', color: 'blue' },
  
  // 紫色系 - 动作与风格问题
  { id: 'static', label: '画面静止', value_en: 'static, still image', color: 'purple' },
  { id: 'unnatural_motion', label: '动作不自然', value_en: 'unnatural motion, stiff movement', color: 'purple' },
  { id: 'duplicate', label: '重复画面', value_en: 'duplicate, repetitive', color: 'purple' },
  
  // 粉色系 - 其他问题
  { id: 'glitch', label: '画面故障', value_en: 'glitch, artifact', color: 'pink' },
  { id: 'cartoon', label: '卡通风格', value_en: 'cartoon, anime style', color: 'pink' },
  { id: 'uncanny', label: '诡异感', value_en: 'uncanny valley, creepy', color: 'pink' }
];

export const TARGET_MARKETS = [
  { code: 'Thailand', label: '🇹🇭 泰国 (Thailand)' },
  { code: 'Vietnam', label: '🇻🇳 越南 (Vietnam)' },
  { code: 'Philippines', label: '🇵🇭 菲律宾 (Philippines)' },
  { code: 'Malaysia', label: '🇲🇾 马来西亚 (Malaysia)' },
  { code: 'Indonesia', label: '🇮🇩 印度尼西亚 (Indonesia)' },
  { code: 'China', label: '🇨🇳 中国 (China)' },
  { code: 'USA', label: '🇺🇸 美国 (USA)' },
  { code: 'Japan', label: '🇯🇵 日本 (Japan)' },
  { code: 'Mexico', label: '🇲🇽 墨西哥 (Mexico)' },
  { code: 'Argentina', label: '🇦🇷 阿根廷 (Argentina)' }
];

export const MARKETING_STRATEGIES = {
  'USA': {
    title: "🔥 STOP SCROLLING! This Smart Mug Changed My Life 🤯",
    hashtags: ["#SmartMug", "#TechGadgets", "#AmazonFinds", "#WinterEssentials", "#OfficeHacks", "#fyp"],
    copy: "OMG! 😱 This smart mug literally keeps my coffee at 55°C all day. Best office hack ever! 🔥 Link in bio!"
  },
  'Thailand': {
    title: "✨ แก้วน้ำเก็บอุณหภูมิอัจฉริยะ ดีไซน์สวยมาก! ☕️",
    hashtags: ["#SmartMug", "#ของมันต้องมี", "#ShopeeTH", "#LazadaTH", "#รีวิวของดี", "#Tiktokพากิน"],
    copy: "Must Have! ☕️ แก้วน้ำเก็บอุณหภูมิอัจฉริยะ ดีไซน์สวยมาก รักเลย! กดตะกร้าเลย 👇"
  },
  'China': {
    title: "这真的是打工人续命神器！55度恒温太绝了😭",
    hashtags: ["#智能恒温杯", "#办公室好物", "#好物推荐", "#提升幸福感的小物", "#冬日热饮"],
    copy: "冬天怕冷的姐妹看过来！随时都能喝到55度的热水，幸福感爆棚！💖 #好物推荐 #办公室神器"
  },
  'default': {
    title: "Discover the Ultimate Smart Mug Experience! ☕️",
    hashtags: ["#SmartMug", "#TechLife", "#GadgetLover", "#DailyVlog"],
    copy: "Keep your drink perfect at 55°C. The best companion for your daily work. ✨"
  }
};
