import React, { useState } from 'react';
import { 
  Camera, Upload, Sparkles, User as UserIcon, Type, Video, Mic, Play, Copy, CheckCircle2, 
  Plus, Save, Palette, Smile, Globe, RefreshCw, Pencil, X, 
  Lock, Zap, Image as ImageIcon, Trash2, Clock, Ban, MapPin, 
  Download, Share2, Check, QrCode, Crown, History, Home, LogOut, CreditCard,
  ChevronRight, MessageCircle, DollarSign, TrendingDown, Package, User, Settings, Film
} from 'lucide-react';

// --- 预设数据库 ---
const INITIAL_ACTORS = [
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

const STYLE_PRESETS = [
  { id: 'tiktok_vlog', name: 'TikTok自拍 / Vlog风格', prompt_modifier_en: 'Vertical 9:16, TikTok UGC style.', env_modifier_zh: '家庭办公桌背景，柔和环形灯光。' },
  { id: 'cinematic', name: '高端TVC广告风格', prompt_modifier_en: 'Cinematic 16:9, High-end commercial style.', env_modifier_zh: '专业摄影棚背景，戏剧性轮廓光。' },
  { id: 'lifestyle', name: '生活方式 (Ins风)', prompt_modifier_en: 'Vertical 9:16, Instagram Reel style.', env_modifier_zh: '温馨客厅，清晨阳光，审美装饰。' }
];

const EMOTION_PRESETS = [
  { id: 'enthusiastic', name: '激情/亢奋', prompt_en: 'High energy' },
  { id: 'empathetic', name: '共情/治愈', prompt_en: 'Soft facial expressions' },
  { id: 'professional', name: '严肃/专业', prompt_en: 'Confident gaze' },
  { id: 'humorous', name: '幽默/搞怪', prompt_en: 'Playful smirk' }
];

const VOICE_PRESETS = [
  { id: 'fast_excited', name: '语速快 - 激动种草', audio_prompt_en: 'Fast-paced, high pitch' },
  { id: 'slow_soothing', name: '语速慢 - 温柔治愈', audio_prompt_en: 'Slow-paced, soft breathy voice' },
  { id: 'medium_pro', name: '语速中 - 清晰专业', audio_prompt_en: 'Medium-paced, articulate' }
];

const NEGATIVE_PROMPTS = [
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

const TARGET_MARKETS = [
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

// --- 营销策略库 ---
const MARKETING_STRATEGIES: Record<string, {title: string; hashtags: string[]; copy: string}> = {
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

type User = {
  name: string;
  credits: number;
  avatar: string;
  tier: 'free' | 'pro' | 'enterprise';
  email: string;
};

type ScriptLine = {
  id: number;
  time: string;
  scene: string;
  action: string;
  dialogue: string;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'login' | 'editor' | 'profile' | 'payment' | 'generating' | 'success'>('home');
  const [user, setUser] = useState<User | null>(null);

  // Step 1 Inputs
  const [productInfo, setProductInfo] = useState({
    name: '智能恒温咖啡杯',
    material: '磨砂金属，防指纹涂层',
    size: '350ml，高15cm，单手可握',
    usage: '触摸杯身显示温度，直接饮用',
    sellingPoint: '55度恒温，上班族神器，冬天必备',
    targetCountry: 'Thailand'
  });
  const [previewImages, setPreviewImages] = useState<(string | null)[]>([null, null, null]);

  // Step 2 Actors
  const [actors, setActors] = useState(INITIAL_ACTORS);
  const [selectedActor, setSelectedActor] = useState(INITIAL_ACTORS[0]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingActorId, setEditingActorId] = useState<string | null>(null);
  const [actorForm, setActorForm] = useState({ name: '', age: '', gender: 'Female', country: 'USA', style: '', clothing: '' });

  // Step 3-5 Params
  const [selectedStyle, setSelectedStyle] = useState(STYLE_PRESETS[0]);
  const [selectedEmotion, setSelectedEmotion] = useState(EMOTION_PRESETS[0]);
  const [selectedVoice, setSelectedVoice] = useState(VOICE_PRESETS[0]);
  const [sceneDescription, setSceneDescription] = useState('');
  const [selectedNegativeTags, setSelectedNegativeTags] = useState(['blur', 'distortion', 'text', 'bad_hands', 'bad_face', 'static']);

  // Step 6 Scripts
  const [scriptLines, setScriptLines] = useState<ScriptLine[]>([
    { id: 1, time: '0-5s', scene: '', action: '', dialogue: '' },
    { id: 2, time: '5-10s', scene: '', action: '', dialogue: '' },
    { id: 3, time: '10-15s', scene: '', action: '', dialogue: '' }
  ]);

  // Output
  const [chinesePrompt, setChinesePrompt] = useState('');
  const [isPromptReady, setIsPromptReady] = useState(false);
  
  // Profile Page Tab State (must be at top level, not conditional)
  const [activeTab, setActiveTab] = useState<'videos' | 'prompts' | 'actors'>('videos');
  const [expandedPromptId, setExpandedPromptId] = useState<number | null>(null);
  
  // User Menu Dropdown State
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'zh' | 'en'>('zh');

  // --- Handlers ---
  const handleLogin = () => {
    setUser({
      name: "Alex Creator",
      credits: 1100,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      tier: 'pro',
      email: 'alex@example.com'
    });
    setCurrentView('editor');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
    setIsUserMenuOpen(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (file) {
      const newImages = [...previewImages];
      newImages[index] = URL.createObjectURL(file);
      setPreviewImages(newImages);
    }
    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    const n = [...previewImages];
    n[index] = null;
    setPreviewImages(n);
  };

  const handleGenerateLooks = () => {
    setActorForm({ ...actorForm, style: "邻家女孩感，淡妆，凌乱丸子头，轻微雀斑" });
  };

  const handleGenerateClothing = () => {
    setActorForm({ ...actorForm, clothing: "灰色Oversize卫衣 (棉质纹理，无Logo)" });
  };

  const handleGenerateScene = () => {
    setSceneDescription("温馨的家庭卧室，午后的阳光透过白色纱帘，背景有书架和绿植");
  };

  const toggleNegativeTag = (tagId: string) => {
    if (selectedNegativeTags.includes(tagId)) {
      setSelectedNegativeTags(selectedNegativeTags.filter(id => id !== tagId));
    } else {
      setSelectedNegativeTags([...selectedNegativeTags, tagId]);
    }
  };

  const startCreateActor = () => {
    setEditingActorId(null);
    setActorForm({ name: '', age: '', gender: 'Female', country: 'USA', style: '', clothing: '' });
    setIsFormOpen(true);
  };

  const startEditActor = (e: React.MouseEvent, actor: typeof INITIAL_ACTORS[0]) => {
    e.stopPropagation();
    setEditingActorId(actor.id);
    setActorForm(actor);
    setIsFormOpen(true);
  };

  const handleSaveActor = () => {
    const newActor = {
      ...actorForm,
      id: Date.now().toString(),
      icon: actorForm.gender === 'Female' ? '👩' : '👨',
      description: `${actorForm.age}岁，${actorForm.country}`,
      dna_prompt_en: ''
    };
    if (editingActorId) {
      setActors(actors.map(a => a.id === editingActorId ? { ...a, ...actorForm } : a));
    } else {
      setActors([...actors, newActor]);
    }
    setIsFormOpen(false);
  };

  const addScriptLine = () => {
    if (scriptLines.length < 5) {
      setScriptLines([...scriptLines, { id: scriptLines.length + 1, time: '待生成...', scene: '', action: '', dialogue: '' }]);
    }
  };

  const removeScriptLine = (index: number) => {
    const n = [...scriptLines];
    n.splice(index, 1);
    setScriptLines(n.map((l, i) => ({ ...l, id: i + 1, time: '待生成...' })));
  };

  const handleGenerateScript = () => {
    const newScript = scriptLines.map((l, i) => ({
      ...l,
      time: `${i * 5}-${(i + 1) * 5}s`,
      scene: `AI 生成画面 ${i + 1}: 展示${productInfo.name}细节`,
      action: `AI 生成动作 ${i + 1}: 演员微笑展示产品`,
      dialogue: `AI 生成台词 ${i + 1}: 这是${productInfo.targetCountry}最火的单品！`
    }));
    setScriptLines(newScript);
  };

  const generatePrompts = () => {
    const negativePromptZh = selectedNegativeTags.length > 0
      ? selectedNegativeTags.map(id => NEGATIVE_PROMPTS.find(t => t.id === id)?.label).join('，')
      : "无";

    let scriptBlockZh = "";
    scriptLines.forEach(line => {
      scriptBlockZh += `[${line.time}]\n画面: ${line.scene || '...'}\n动作: ${line.action || '...'}\n台词: "${line.dialogue || '...'}"\n\n`;
    });

    const zh = `【模型配置】Sora 2 | 目标市场: ${productInfo.targetCountry}\n【负面规避】${negativePromptZh}\n\n【分镜脚本】\n${scriptBlockZh}`;
    setChinesePrompt(zh);
    setIsPromptReady(true);
  };

  const handleFinalSubmit = () => {
    if (!isPromptReady) {
      alert("请先点击上方的'生成视频提示词'按钮，让 AI 准备好执行指令。");
      return;
    }
    setCurrentView('generating');
    setTimeout(() => {
      setCurrentView('success');
    }, 3000);
  };

  // --- VIEWS ---

  // 0. Home / Landing Page
  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white">
                <Zap size={20} />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">AI Video Director</h1>
                <p className="text-indigo-300 text-xs">电商版Heygen · Powered by Sora 2</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentView('login')}
                className="text-gray-300 hover:text-white transition-colors px-4 py-2"
              >
                登录
              </button>
              <button 
                onClick={() => setCurrentView('login')}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg hover:shadow-indigo-500/50 transition-all"
              >
                免费开始
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              AI视频导演<br/>
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                一键将商品转化为专业营销视频
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              专为跨境电商、独立站运营和品牌营销打造的SaaS平台<br/>
              解决内容创作的<span className="text-indigo-400 font-semibold">时效、成本、效果</span>三大难题
            </p>
            <div className="flex items-center justify-center gap-4">
              <button 
                onClick={() => setCurrentView('login')}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl text-lg hover:shadow-2xl hover:shadow-indigo-500/50 transition-all hover:scale-105 flex items-center gap-2"
              >
                <Zap size={20} /> 立即开始创作
              </button>
              <button className="bg-slate-800 text-white px-8 py-4 rounded-xl text-lg hover:bg-slate-700 transition-all border border-slate-700 flex items-center gap-2">
                <Play size={20} /> 观看演示视频
              </button>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-20 px-6 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">您是否面临这些挑战？</h2>
              <p className="text-gray-400 text-lg">传统视频制作的三大痛点</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-red-900/20 to-red-800/10 rounded-2xl p-8 border border-red-700/30">
                <div className="w-14 h-14 bg-red-500/20 rounded-xl flex items-center justify-center mb-6">
                  <Clock size={28} className="text-red-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">时效问题</h3>
                <p className="text-gray-300 leading-relaxed">
                  传统拍摄需要1-2周，错过热点和促销黄金期，市场机会稍纵即逝
                </p>
              </div>
              <div className="bg-gradient-to-br from-orange-900/20 to-orange-800/10 rounded-2xl p-8 border border-orange-700/30">
                <div className="w-14 h-14 bg-orange-500/20 rounded-xl flex items-center justify-center mb-6">
                  <DollarSign size={28} className="text-orange-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">成本压力</h3>
                <p className="text-gray-300 leading-relaxed">
                  拍摄团队、演员、场地、后期制作，单条视频成本高达¥5,000-50,000
                </p>
              </div>
              <div className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/10 rounded-2xl p-8 border border-yellow-700/30">
                <div className="w-14 h-14 bg-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                  <TrendingDown size={28} className="text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">效果不稳定</h3>
                <p className="text-gray-300 leading-relaxed">
                  难以把控文化差异和受众偏好，跨国营销转化率低，投放ROI不可控
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">6步工作流程，轻松搞定</h2>
              <p className="text-gray-400 text-lg">从商品信息到专业视频，全程AI智能辅助</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { step: 1, title: '商品档案', desc: '输入商品信息、目标市场、视频风格', icon: Package },
                { step: 2, title: '虚拟演员', desc: '选择AI演员形象、年龄、风格', icon: User },
                { step: 3, title: '导演参数', desc: '设置情感、语速、镜头语言', icon: Settings },
                { step: 4, title: '场景设计', desc: 'AI生成场景描述和氛围', icon: Camera },
                { step: 5, title: '智能分镜', desc: 'AI生成画面、动作、台词脚本', icon: Film },
                { step: 6, title: 'AI生成', desc: '一键生成专业营销视频', icon: Sparkles }
              ].map((item) => (
                <div key={item.step} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-indigo-500/50 transition-all group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
                      {item.step}
                    </div>
                    <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                      <item.icon size={20} className="text-indigo-400" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Cases Section */}
        <section className="py-20 px-6 bg-slate-800/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">案例展示</h2>
              <p className="text-gray-400 text-lg">看看我们的AI如何为不同市场创作视频</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { market: '🇹🇭 Thailand', style: 'TikTok风格', product: '智能恒温杯' },
                { market: '🇺🇸 USA', style: 'TVC广告', product: '运动手表' },
                { market: '🇯🇵 Japan', style: 'Lifestyle', product: '美容仪' },
                { market: '🇬🇧 UK', style: 'Vlog风格', product: '智能音箱' },
                { market: '🇨🇳 China', style: '短视频', product: '无线耳机' }
              ].map((item, i) => (
                <div key={i} className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-indigo-500/50 transition-all group cursor-pointer">
                  <div className="relative overflow-hidden" style={{ aspectRatio: '9/16' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
                      <Play size={48} className="text-white/80 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="absolute top-2 left-2 bg-indigo-600 text-white px-2 py-1 rounded text-xs">
                      {item.style}
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded text-xs">
                        {item.market}
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-white text-sm font-medium truncate">{item.product}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">灵活点数充值</h2>
              <p className="text-gray-400 text-lg mb-6">1元=10点数，50点数=1个视频，无起充门槛</p>
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-2xl px-6 py-4">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                  <Zap size={24} className="text-white" />
                </div>
                <div className="text-left">
                  <div className="text-green-300 text-sm">新用户福利</div>
                  <div className="text-white font-bold text-lg">注册即送 100 点数</div>
                  <div className="text-green-200 text-xs">≈ 可生成 2 个视频</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
              {[
                { 
                  name: '入门包', 
                  price: '¥10', 
                  credits: '100',
                  bonus: '',
                  videos: '2个视频',
                  features: ['基础视频生成', '1080p输出', '永久有效'],
                  color: 'from-gray-600 to-gray-700',
                  discount: ''
                },
                { 
                  name: '轻量包', 
                  price: '¥50', 
                  credits: '500',
                  bonus: '',
                  videos: '10个视频',
                  features: ['全部演员库', '1080p输出', '永久有效'],
                  color: 'from-blue-600 to-cyan-600',
                  discount: ''
                },
                { 
                  name: '标准包', 
                  price: '¥100', 
                  credits: '1100',
                  bonus: '+100 赠送',
                  videos: '22个视频',
                  features: ['批量生成', '优先队列', '永久有效'],
                  color: 'from-indigo-600 to-purple-600',
                  popular: true,
                  discount: '9折优惠'
                },
                { 
                  name: '专业包', 
                  price: '¥300', 
                  credits: '3300',
                  bonus: '+300 赠送',
                  videos: '66个视频',
                  features: ['4K输出', '技术支持', '永久有效'],
                  color: 'from-purple-600 to-pink-600',
                  discount: '9折优惠'
                },
                { 
                  name: '企业包', 
                  price: '¥1000', 
                  credits: '12000',
                  bonus: '+2000 赠送',
                  videos: '240个视频',
                  features: ['API接入', '专属客服', '永久有效'],
                  color: 'from-pink-600 to-red-600',
                  discount: '8.3折'
                }
              ].map((plan, i) => (
                <div key={i} className={`relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 md:p-6 border ${plan.popular ? 'border-indigo-500 shadow-xl shadow-indigo-500/20 md:scale-105' : 'border-slate-700/50'} transition-all hover:scale-105`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs">
                      🔥 最划算
                    </div>
                  )}
                  {plan.discount && !plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-3 py-1 rounded-full text-xs">
                      {plan.discount}
                    </div>
                  )}
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{plan.name}</h3>
                  <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent mb-1`}>
                    {plan.price}
                  </div>
                  <div className="mb-3">
                    <p className="text-xl md:text-2xl text-indigo-300 font-bold">{plan.credits}<span className="text-sm text-gray-400 ml-1">点数</span></p>
                    {plan.bonus && (
                      <span className="inline-block mt-1 bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-xs">
                        {plan.bonus}
                      </span>
                    )}
                  </div>
                  <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg px-2 py-1.5 mb-3">
                    <p className="text-indigo-300 text-xs md:text-sm text-center font-semibold">≈ {plan.videos}</p>
                  </div>
                  <ul className="space-y-1.5 md:space-y-2 mb-4">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-gray-300 text-xs md:text-sm">
                        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                          <Check size={8} className="text-green-400 md:w-3 md:h-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => setCurrentView('login')}
                    className={`w-full py-2 md:py-2.5 rounded-xl font-medium transition-all text-xs md:text-sm ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/50' 
                        : 'bg-slate-700 text-white hover:bg-slate-600'
                    }`}
                  >
                    立即购买
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credits Usage Guide */}
        <section className="py-20 px-6 bg-slate-800/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">点数消耗说明</h2>
              <p className="text-gray-400">透明定价，按需消耗</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Video size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">15秒视频</h3>
                    <p className="text-blue-400 text-sm">720p 标清</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">50 <span className="text-lg text-gray-400">点数</span></div>
                <p className="text-gray-400 text-sm">适合社交媒体快速投放</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/50 relative">
                <div className="absolute -top-3 right-4 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs">推荐</div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center">
                    <Sparkles size={24} className="text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">30秒视频</h3>
                    <p className="text-indigo-400 text-sm">1080p 高清</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">100 <span className="text-lg text-gray-400">点数</span></div>
                <p className="text-gray-400 text-sm">完整产品展示和推广</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Crown size={24} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">60秒视频</h3>
                    <p className="text-purple-400 text-sm">4K 超清</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2">200 <span className="text-lg text-gray-400">点数</span></div>
                <p className="text-gray-400 text-sm">品牌宣传片级别输出</p>
              </div>
            </div>
            <div className="mt-8 bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Zap size={16} className="text-indigo-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">点数永久有效 · 不限使用时间</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    购买的点数永久保存在您的账户中，无使用期限限制。随时创作，灵活使用。生成失败不扣点，满意后再确认消耗。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-white mb-4">准备好开始了吗？</h2>
            <p className="text-indigo-100 text-lg mb-8">
              加入数千家企业，让AI视频导演助力您的全球营销
            </p>
            <button 
              onClick={() => setCurrentView('login')}
              className="bg-white text-indigo-600 px-8 py-4 rounded-xl text-lg font-medium hover:shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-2"
            >
              <Zap size={20} /> 免费开始创作
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-slate-800">
          <div className="max-w-7xl mx-auto text-center text-gray-500">
            <p>© 2024 AI Video Director. Powered by Sora 2 Technology.</p>
          </div>
        </footer>
      </div>
    );
  }

  // 1. Login View
  if (currentView === 'login') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white mx-auto mb-4">AI</div>
            <h2 className="text-gray-900">欢迎回来</h2>
            <p className="text-gray-500 mt-2">登录您的 AI 电商视频工作台</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1">电子邮箱 / 手机号</label>
              <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="name@company.com" />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">密码</label>
              <input type="password" className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="••••••••" />
            </div>
            <button onClick={handleLogin} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg transition-colors shadow-lg shadow-indigo-200">
              立即登录
            </button>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
              <div className="relative flex justify-center"><span className="px-2 bg-white text-gray-500">或使用社交账号</span></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg hover:bg-gray-50 text-gray-700"><Globe size={18} /> Google</button>
              <button className="flex items-center justify-center gap-2 border border-gray-200 py-2.5 rounded-lg hover:bg-gray-50 text-gray-700"><MessageCircle className="text-green-500" size={18} /> WeChat</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Generating View
  if (currentView === 'generating') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] opacity-10 bg-cover bg-center"></div>
        <div className="z-10 flex flex-col items-center">
          <div className="w-24 h-24 relative mb-8">
            <div className="absolute inset-0 border-4 border-t-indigo-500 border-r-transparent border-b-purple-500 border-l-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-4 border-t-transparent border-r-blue-400 border-b-transparent border-l-pink-400 rounded-full animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto text-white animate-pulse" size={32} />
          </div>
          <h2 className="mb-2">AI 导演正在拍摄中...</h2>
          <p className="text-slate-400">正在调度 Sora 2 算力 · 生成原生语音 · 匹配{productInfo.targetCountry}文化特征</p>
        </div>
      </div>
    );
  }

  // 3. Success View
  if (currentView === 'success') {
    const marketStrategy = MARKETING_STRATEGIES[productInfo.targetCountry] || MARKETING_STRATEGIES['default'];
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white"><Check size={20} /></div>
              <h1 className="text-gray-900">视频生成成功!</h1>
            </div>
            <button onClick={() => setCurrentView('editor')} className="text-gray-500 hover:text-gray-900 flex items-center gap-2 font-medium">
              <RefreshCw size={16} /> 返回编辑器
            </button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-800 group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60"></div>
              <img src="https://images.unsplash.com/photo-1512568400610-62da28bc8a13?q=80&w=1000&auto=format&fit=crop" alt="Video Thumbnail" className="w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/50">
                  <Play size={32} className="text-white ml-1" />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                <Download size={20} className="text-indigo-600" /> 资产交付
              </h3>
              <div className="flex flex-wrap gap-3">
                <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md">
                  <Download size={18} /> 下载 1080P 无水印
                </button>
                <button className="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition-all">
                  <Share2 size={18} /> 复制链接
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 rounded-xl border border-indigo-100 relative">
              <div className="absolute top-0 right-0 bg-indigo-600 text-white px-2 py-1 rounded-bl-lg">AI MARKETING</div>
              <h3 className="text-indigo-900 mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-600" />
                {productInfo.targetCountry} 市场爆款推荐
              </h3>

              <div className="mb-4">
                <label className="text-gray-500 uppercase mb-1 block">Recommended Title (爆款标题)</label>
                <div className="flex gap-2">
                  <input readOnly value={marketStrategy.title} className="w-full bg-white border border-indigo-100 rounded px-3 py-2 text-gray-800" />
                  <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded border border-indigo-100"><Copy size={16} /></button>
                </div>
              </div>

              <div className="mb-4">
                <label className="text-gray-500 uppercase mb-1 block">Viral Hashtags (流量标签)</label>
                <div className="flex flex-wrap gap-2">
                  {marketStrategy.hashtags.map(tag => (
                    <span key={tag} className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full cursor-pointer hover:bg-indigo-200 transition-colors">
                      {tag}
                    </span>
                  ))}
                  <button className="text-indigo-400 hover:text-indigo-600 flex items-center ml-1"><RefreshCw size={12} /> 换一批</button>
                </div>
              </div>

              <div>
                <label className="text-gray-500 uppercase mb-1 block">Copywriting (种草文案)</label>
                <div className="bg-white/80 p-3 rounded-lg border border-indigo-100 text-gray-600 relative">
                  {marketStrategy.copy}
                  <button className="absolute bottom-2 right-2 text-indigo-400 hover:text-indigo-600" title="复制"><Copy size={14} /></button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // 4. Profile View (我的资产 - 重新设计)
  if (currentView === 'profile') {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <NavBar 
          user={user!} 
          setView={setCurrentView} 
          active="profile"
          isUserMenuOpen={isUserMenuOpen}
          setIsUserMenuOpen={setIsUserMenuOpen}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          onLogout={handleLogout}
        />
        <main className="max-w-7xl mx-auto px-4 py-8">
          {/* Profile Header */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 h-32"></div>
            <div className="px-8 pb-8">
              <div className="relative flex flex-col sm:flex-row justify-between items-start sm:items-end -mt-12 mb-6 gap-4">
                <div className="flex items-end gap-4">
                  <img src={user?.avatar} alt="Avatar" className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-gray-200" />
                  <div className="mb-1">
                    <h1 className="text-gray-900">{user?.name}</h1>
                    <p className="text-gray-500 flex items-center gap-1">
                      {user?.tier === 'pro' && 'Pro Plan Member'} <Crown size={14} className="text-yellow-500 fill-yellow-500" />
                    </p>
                    <p className="text-gray-400 mt-1">{user?.email}</p>
                  </div>
                </div>
                <button onClick={() => setCurrentView('payment')} className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg shadow-md hover:bg-indigo-700 transition-all flex items-center gap-2">
                  <Zap size={18} className="fill-yellow-400 text-yellow-400" /> 充值算力
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                  <div className="text-indigo-600 mb-1 flex items-center gap-1">
                    <Zap size={14} /> 剩余算力
                  </div>
                  <div className="text-indigo-900">{user?.credits || 0}</div>
                  <p className="text-indigo-500">≈ {Math.floor((user?.credits || 0) / 10)} 个视频</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-gray-500 mb-1 flex items-center gap-1">
                    <Video size={14} /> 生成视频
                  </div>
                  <div className="text-gray-900">24</div>
                  <p className="text-gray-400">本月 12 个</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-gray-500 mb-1 flex items-center gap-1">
                    <Type size={14} /> 提示词库
                  </div>
                  <div className="text-gray-900">18</div>
                  <p className="text-gray-400">可复用</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="text-gray-500 mb-1 flex items-center gap-1">
                    <UserIcon size={14} /> 创建角色
                  </div>
                  <div className="text-gray-900">6</div>
                  <p className="text-gray-400">虚拟演员</p>
                </div>
              </div>
            </div>
          </div>

          {/* Assets Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Tab Headers */}
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  onClick={() => setActiveTab('videos')}
                  className={`flex-1 px-6 py-4 font-medium transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'videos'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Video size={18} />
                  生成历史视频 (24)
                </button>
                <button
                  onClick={() => setActiveTab('prompts')}
                  className={`flex-1 px-6 py-4 font-medium transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'prompts'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Type size={18} />
                  生成的提示词 (18)
                </button>
                <button
                  onClick={() => setActiveTab('actors')}
                  className={`flex-1 px-6 py-4 font-medium transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'actors'
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <UserIcon size={18} />
                  创建的角色 (6)
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {/* 1. 生成历史视频 */}
              {activeTab === 'videos' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-gray-900 mb-1">我的视频资产</h3>
                      <p className="text-gray-500">已生成 24 个视频，累计节省成本 ¥4,500+</p>
                    </div>
                    <div className="flex gap-2">
                      <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700">
                        <option>全部市场</option>
                        <option>Thailand</option>
                        <option>USA</option>
                        <option>China</option>
                      </select>
                      <select className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700">
                        <option>最新优先</option>
                        <option>最早优先</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-all cursor-pointer">
                        {/* 9:16 视频预览区 */}
                        <div className="relative overflow-hidden" style={{ aspectRatio: '9/16' }}>
                          <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                            <Play size={48} className="text-indigo-300 group-hover:scale-110 transition-transform" />
                          </div>
                          <div className="absolute top-2 left-2 bg-indigo-600 text-white px-2 py-1 rounded text-xs">TikTok风格</div>
                          <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded backdrop-blur-sm text-xs">15s</div>
                          <div className="absolute bottom-2 left-2 flex gap-1">
                            <span className="bg-white/90 text-gray-700 px-2 py-0.5 rounded text-xs">🇹🇭 Thailand</span>
                          </div>
                        </div>
                        {/* 视频信息 */}
                        <div className="p-3">
                          <h4 className="text-gray-900 mb-1 text-sm">智能恒温杯推广视频 {i}</h4>
                          <p className="text-gray-500 text-xs mb-1">Lily • 激情/亢奋</p>
                          <p className="text-gray-400 text-xs mb-3">2024-11-{20 + i} 14:30</p>
                          <div className="flex gap-2">
                            <button 
                              onClick={(e) => { e.stopPropagation(); alert('下载视频 ' + i); }}
                              className="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1 text-xs"
                            >
                              <Download size={12} /> 下载
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); setActiveTab('prompts'); }}
                              className="flex-1 bg-gray-100 text-gray-700 py-2 rounded hover:bg-gray-200 transition-colors text-xs"
                            >
                              详情
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); alert('复制视频链接'); }}
                              className="px-3 bg-gray-100 text-gray-700 py-2 rounded hover:bg-gray-200 transition-colors"
                            >
                              <Copy size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. 生成的提示词 */}
              {activeTab === 'prompts' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-gray-900 mb-1">提示词资产库</h3>
                      <p className="text-gray-500">保存的提示词可以快速复用，提升创作效率</p>
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
                      <Plus size={16} /> 新建提示词
                    </button>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-indigo-200 transition-all group">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="text-gray-900">智能恒温杯 - Thailand市��提示词 {i}</h4>
                              <span className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded">TikTok风格</span>
                              <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded">🇹🇭 Thailand</span>
                            </div>
                            <p className="text-gray-500 mb-2">创建时间: 2024-11-{20 + i} • 已使用 {i * 2} 次</p>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => { alert('已复制到剪贴板'); }}
                              className="text-indigo-600 hover:text-indigo-700 p-2 hover:bg-indigo-50 rounded transition-colors" 
                              title="复制"
                            >
                              <Copy size={16} />
                            </button>
                            <button 
                              onClick={() => { setCurrentView('editor'); alert('加载提示词到编辑器'); }}
                              className="text-gray-600 hover:text-gray-700 p-2 hover:bg-gray-200 rounded transition-colors" 
                              title="编辑"
                            >
                              <Pencil size={16} />
                            </button>
                            <button 
                              onClick={() => { if (confirm('确定要删除这个提示词吗？')) alert('已删除'); }}
                              className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors" 
                              title="删除"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                        <div className="bg-white rounded-lg p-3 border border-gray-200">
                          <p className={`text-gray-600 text-sm whitespace-pre-wrap ${expandedPromptId !== i ? 'line-clamp-2' : ''}`}>
                            {`【模型配置】Sora 2 | 目标市场: Thailand | 视频风格: TikTok自拍 / Vlog风格
【演员】Lily, 22岁女性，邻家女孩感，淡妆，凌乱丸子头
【情感】激情/亢奋 | 【语速】快速激动种草
【场景】温馨的家庭卧室，午后的阳光透过白色纱帘${expandedPromptId === i ? `

【分镜脚本】
[0-5s]
画面: 温馨卧室场景，阳光透过白色纱帘洒进房间，智能恒温杯放在床头柜上
动作: 演员从睡眠中醒来，伸懒腰，看向智能恒温杯，露出惊喜的表情
台词: "天哪！这个智能恒温杯改变了我的生活！"

[5-10s]
画面: 特写智能恒温杯的温度显示屏和触控面板
动作: 演员拿起杯子，手指轻触触控面板展示功能
台词: "它可以精确控制温度，随时都能喝到最舒适的温度！"

[10-15s]
画面: 演员坐在床边，享受地喝着温水
动作: 演员微笑着对镜头竖起大拇指
台词: "在Thailand超级火！现在下单还有优惠，快来试试吧！"` : '...'}`}
                          </p>
                          <button 
                            onClick={() => setExpandedPromptId(expandedPromptId === i ? null : i)}
                            className="text-indigo-600 hover:text-indigo-700 mt-2 flex items-center gap-1 text-sm"
                          >
                            {expandedPromptId === i ? '收起提示词' : '查看完整提示词'} <ChevronRight size={14} className={expandedPromptId === i ? 'rotate-90' : ''} />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          <button 
                            onClick={() => { setCurrentView('editor'); alert('使用此提示词创建新视频'); }}
                            className="bg-indigo-600 text-white px-4 py-1.5 rounded hover:bg-indigo-700 transition-colors text-sm"
                          >
                            使用此提示词创建视频
                          </button>
                          <button 
                            onClick={() => { setCurrentView('editor'); alert('提示词已复制到工作台'); }}
                            className="bg-gray-200 text-gray-700 px-4 py-1.5 rounded hover:bg-gray-300 transition-colors text-sm"
                          >
                            复制到工作台
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. 创建的角色 */}
              {activeTab === 'actors' && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-gray-900 mb-1">虚拟演员资产库</h3>
                      <p className="text-gray-500">管理您创建的虚拟演员，可在工作台快速调用</p>
                    </div>
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2">
                      <Plus size={16} /> 创建新角色
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {actors.map((actor, i) => (
                      <div key={actor.id} className="bg-white rounded-xl p-5 border border-gray-200 hover:border-indigo-300 transition-all group hover:shadow-md">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center text-2xl">
                              {actor.icon}
                            </div>
                            <div>
                              <h4 className="text-gray-900">{actor.name}</h4>
                              <p className="text-gray-500">{actor.age}岁 • {actor.gender === 'Female' ? '女性' : '男性'}</p>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            <button className="text-gray-600 hover:text-indigo-600 p-1.5 hover:bg-indigo-50 rounded transition-colors" title="编辑">
                              <Pencil size={14} />
                            </button>
                            <button className="text-gray-600 hover:text-red-600 p-1.5 hover:bg-red-50 rounded transition-colors" title="删除">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="space-y-2 mb-4">
                          <div>
                            <label className="text-gray-500 block mb-1">国家/地区</label>
                            <span className="text-gray-700 bg-gray-100 px-2 py-1 rounded inline-flex items-center gap-1">
                              <MapPin size={12} /> {actor.country}
                            </span>
                          </div>
                          <div>
                            <label className="text-gray-500 block mb-1">外貌风格</label>
                            <p className="text-gray-700 line-clamp-2">{actor.style}</p>
                          </div>
                          <div>
                            <label className="text-gray-500 block mb-1">服装穿着</label>
                            <p className="text-gray-700 line-clamp-2">{actor.clothing}</p>
                          </div>
                        </div>
                        <div className="pt-3 border-t border-gray-200 flex items-center justify-between">
                          <span className="text-gray-400">已使用 {i * 3 + 5} 次</span>
                          <button className="bg-indigo-600 text-white px-4 py-1.5 rounded hover:bg-indigo-700 transition-colors">
                            使用角色
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // 5. Payment View
  if (currentView === 'payment') {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <NavBar 
          user={user!} 
          setView={setCurrentView} 
          active="payment"
          isUserMenuOpen={isUserMenuOpen}
          setIsUserMenuOpen={setIsUserMenuOpen}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          onLogout={handleLogout}
        />
        <main className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center mb-10">
            <h2 className="text-gray-900 mb-2">点数充值中心</h2>
            <p className="text-gray-500">1元=10点数，50点数=1个视频，无起充门槛</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            {[
              { title: '入门包', credits: 100, price: '¥10', bonus: '', videos: '2个视频', discount: '', tag: '' },
              { title: '轻量包', credits: 500, price: '¥50', bonus: '', videos: '10个视频', discount: '', tag: '' },
              { title: '标准包', credits: 1100, price: '¥100', bonus: '+100 赠送', videos: '22个视频', discount: '9折', tag: '🔥 最划算', active: true },
              { title: '专业包', credits: 3300, price: '¥300', bonus: '+300 赠送', videos: '66个视频', discount: '9折', tag: '' },
              { title: '企业包', credits: 12000, price: '¥1000', bonus: '+2000 赠送', videos: '240个视频', discount: '8.3折', tag: '大额优惠' },
            ].map((plan, i) => (
              <div key={i} className={`relative bg-white rounded-2xl p-4 border-2 cursor-pointer transition-all ${plan.active ? 'border-indigo-600 shadow-xl scale-105 z-10' : 'border-gray-100 hover:border-indigo-200 shadow-sm'}`}>
                {plan.tag && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-1 rounded-full text-xs whitespace-nowrap">{plan.tag}</div>}
                {plan.discount && <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-0.5 rounded text-xs">{plan.discount}</div>}
                <h3 className="text-gray-900 mb-2 mt-2 font-semibold">{plan.title}</h3>
                <div className="mb-2">
                  <div className="text-2xl md:text-3xl font-bold text-indigo-600 mb-1">{plan.price}</div>
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-lg md:text-xl text-gray-700 font-semibold">{plan.credits}</span>
                    <span className="text-gray-500 text-sm">点数</span>
                  </div>
                  {plan.bonus && (
                    <div className="mt-1.5 inline-block bg-green-50 text-green-600 px-2 py-0.5 rounded-full text-xs">
                      {plan.bonus}
                    </div>
                  )}
                </div>
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg py-1.5 mb-3">
                  <p className="text-indigo-600 text-xs md:text-sm text-center font-semibold">≈ {plan.videos}</p>
                </div>
                <ul className="space-y-1.5 mb-3">
                  <li className="text-gray-600 flex items-center gap-2 text-xs"><Check size={12} className="text-green-500" /> Sora 2 模型</li>
                  <li className="text-gray-600 flex items-center gap-2 text-xs"><Check size={12} className="text-green-500" /> 永久有效</li>
                  <li className="text-gray-600 flex items-center gap-2 text-xs"><Check size={12} className="text-green-500" /> 高清无水印</li>
                </ul>
                <button className={`w-full py-2 rounded-lg font-medium transition-all text-sm ${plan.active ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  立即购买
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-gray-900 mb-6">支付方式</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border rounded-xl p-4 flex flex-col items-center hover:border-blue-400 cursor-pointer transition-colors group">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white">支</div>
                  <span className="text-gray-800">支付宝支付</span>
                </div>
                <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-50 transition-colors">
                  <QrCode size={100} className="text-gray-400 group-hover:text-blue-600" />
                </div>
                <p className="text-gray-400">打开支付宝扫一扫</p>
              </div>

              <div className="border rounded-xl p-4 flex flex-col items-center hover:border-green-400 cursor-pointer transition-colors group">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white">微</div>
                  <span className="text-gray-800">微信支付</span>
                </div>
                <div className="w-40 h-40 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-50 transition-colors">
                  <QrCode size={100} className="text-gray-400 group-hover:text-green-600" />
                </div>
                <p className="text-gray-400">打开微信扫一扫</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // 6. Editor View (Main)
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-20">
      <NavBar 
        user={user!} 
        setView={setCurrentView} 
        active="editor"
        isUserMenuOpen={isUserMenuOpen}
        setIsUserMenuOpen={setIsUserMenuOpen}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        onLogout={handleLogout}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* 左侧：输入控制区 */}
        <div className="lg:col-span-7 space-y-6">

          {/* Step 1: 商品档案 */}
          <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
              <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Camera size={18} className="text-indigo-600" />
              </div>
              <div>
                <h2 className="text-gray-900 text-base font-semibold">Step 1: 商品档案</h2>
                <p className="text-gray-500 text-sm">上传商品参考图，完善产品信息</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-3 flex items-center gap-2">
                  <ImageIcon size={16} className="text-indigo-600" />
                  参考图片 <span className="text-gray-400">(支持1-3张，建议包含不同角度/细节)</span>
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {previewImages.map((img, index) => (
                    <div key={index} className="relative border-2 border-dashed border-gray-300 rounded-xl h-36 bg-gray-50 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/30 transition-all group overflow-hidden">
                      <input
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        onChange={(e) => handleImageUpload(e, index)}
                      />
                      {img ? (
                        <>
                          <img src={img} alt={`Ref ${index + 1}`} className="h-full w-full object-contain p-2" />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage(index);
                            }}
                            className="absolute top-2 right-2 bg-white hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-lg p-1.5 shadow-md z-20 transition-all"
                            title="删除图片"
                          >
                            <Trash2 size={14} />
                          </button>
                        </>
                      ) : (
                        <div className="text-center p-3">
                          <Plus className="text-gray-400 group-hover:text-indigo-600 mb-2 mx-auto" size={24} />
                          <p className="text-gray-600 group-hover:text-indigo-600">图片 {index + 1}</p>
                          <p className="text-gray-400">点击上传</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 商品信息表单 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-1">
                  <label className="block text-gray-700 mb-2 text-sm font-medium">商品名称</label>
                  <input
                    type="text" placeholder="例如：智能恒温杯" value={productInfo.name}
                    onChange={(e) => setProductInfo({ ...productInfo, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-sm font-medium">材质</label>
                  <input
                    type="text" placeholder="例如：磨砂金属" value={productInfo.material}
                    onChange={(e) => setProductInfo({ ...productInfo, material: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-sm font-medium">尺寸/规格</label>
                  <input
                    type="text" placeholder="例如：350ml" value={productInfo.size}
                    onChange={(e) => setProductInfo({ ...productInfo, size: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>

                {/* 目标国家选择框 */}
                <div>
                  <label className="block text-gray-700 mb-2 text-sm font-medium flex items-center gap-1.5">
                    <MapPin size={13} className="text-indigo-600" /> 目标国家/市场
                  </label>
                  <select
                    value={productInfo.targetCountry}
                    onChange={(e) => setProductInfo({ ...productInfo, targetCountry: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white transition-all"
                  >
                    {TARGET_MARKETS.map(market => (
                      <option key={market.code} value={market.code}>
                        {market.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-gray-700 mb-2 text-sm font-medium">具体使用方式</label>
                  <input
                    type="text" placeholder="例如：触摸杯身显示温度，直接饮用" value={productInfo.usage}
                    onChange={(e) => setProductInfo({ ...productInfo, usage: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-gray-700 mb-2 text-sm font-medium flex items-center gap-1.5">
                    <Sparkles size={13} className="text-indigo-600" />
                    核心卖点 <span className="text-gray-500 font-normal">(AI将基于此生成带货台词)</span>
                  </label>
                  <textarea
                    value={productInfo.sellingPoint}
                    onChange={(e) => setProductInfo({ ...productInfo, sellingPoint: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 h-18 resize-none text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    placeholder="描述商品的核心优势和特色功能..."
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: 虚拟角色库 */}
          <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <UserIcon size={18} className="text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-gray-900 text-base font-semibold">Step 2: 虚拟演员</h2>
                  <p className="text-gray-500 text-sm">选择或创建品牌代言人</p>
                </div>
              </div>
              {!isFormOpen && (
                <button onClick={startCreateActor} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-sm hover:shadow-md text-sm">
                  <Plus size={14} /> 新建角色
                </button>
              )}
            </div>
            {isFormOpen ? (
              <div className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-xl p-6 border-2 border-indigo-200 relative shadow-lg">
                <button 
                  onClick={() => setIsFormOpen(false)} 
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1.5 transition-colors"
                >
                  <X size={20} />
                </button>
                
                <div className="mb-6">
                  <h3 className="text-indigo-900 flex items-center gap-2 mb-1">
                    <Sparkles size={20} className="text-indigo-600" /> 
                    {editingActorId ? '编辑虚拟演员' : '创建新角色'}
                  </h3>
                  <p className="text-indigo-600">设计专属于您品牌的虚拟代言人</p>
                </div>

                <div className="space-y-5">
                  {/* 基本信息 */}
                  <div className="bg-white rounded-lg p-4 border border-indigo-100">
                    <label className="text-gray-700 mb-3 block flex items-center gap-2">
                      <UserIcon size={16} className="text-indigo-600" />
                      基本信息
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div>
                        <label className="text-gray-600 mb-1 block">姓名</label>
                        <input 
                          type="text" 
                          placeholder="例如: Lily" 
                          value={actorForm.name} 
                          onChange={e => setActorForm({ ...actorForm, name: e.target.value })} 
                          className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none" 
                        />
                      </div>
                      <div>
                        <label className="text-gray-600 mb-1 block">年龄</label>
                        <input 
                          type="text" 
                          placeholder="例如: 22" 
                          value={actorForm.age} 
                          onChange={e => setActorForm({ ...actorForm, age: e.target.value })} 
                          className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-indigo-500 outline-none" 
                        />
                      </div>
                      <div>
                        <label className="text-gray-600 mb-1 block">性别</label>
                        <select 
                          value={actorForm.gender} 
                          onChange={e => setActorForm({ ...actorForm, gender: e.target.value })} 
                          className="border border-gray-300 rounded-lg px-3 py-2 w-full bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          <option value="Female">Female (女)</option>
                          <option value="Male">Male (男)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-gray-600 mb-1 block">国家/地区</label>
                        <select 
                          value={actorForm.country} 
                          onChange={e => setActorForm({ ...actorForm, country: e.target.value })} 
                          className="border border-gray-300 rounded-lg px-3 py-2 w-full bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {TARGET_MARKETS.map(market => (
                            <option key={market.code} value={market.code}>
                              {market.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* 外貌和服装 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4 border border-indigo-100">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-gray-700 flex items-center gap-2">
                          <Smile size={16} className="text-indigo-600" />
                          外貌风格
                        </label>
                        <button 
                          onClick={handleGenerateLooks} 
                          className="text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-lg border border-indigo-200 transition-colors flex items-center gap-1"
                        >
                          <Sparkles size={12} /> AI生成
                        </button>
                      </div>
                      <textarea 
                        value={actorForm.style} 
                        onChange={e => setActorForm({ ...actorForm, style: e.target.value })} 
                        placeholder="描述角色的外貌特征，例如：邻家女孩感，淡妆，凌乱丸子头，轻微雀斑..."
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full h-24 resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700"
                      />
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-indigo-100">
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-gray-700 flex items-center gap-2">
                          <Palette size={16} className="text-indigo-600" />
                          服装穿着
                        </label>
                        <button 
                          onClick={handleGenerateClothing} 
                          className="text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-lg border border-indigo-200 transition-colors flex items-center gap-1"
                        >
                          <Sparkles size={12} /> AI生成
                        </button>
                      </div>
                      <textarea 
                        value={actorForm.clothing} 
                        onChange={e => setActorForm({ ...actorForm, clothing: e.target.value })} 
                        placeholder="描述角色的服装搭配，例如：灰色Oversize卫衣（棉质纹理，无Logo）..."
                        className="border border-gray-300 rounded-lg px-3 py-2 w-full h-24 resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-gray-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6 pt-4 border-t border-indigo-100">
                  <button 
                    onClick={handleSaveActor} 
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
                  >
                    <Save size={18} /> 保存角色
                  </button>
                  <button 
                    onClick={() => setIsFormOpen(false)} 
                    className="bg-white border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg transition-all"
                  >
                    取消
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {actors.map((actor) => (
                  <button key={actor.id} onClick={() => setSelectedActor(actor)} className={`relative p-4 rounded-xl border-2 text-left transition-all group ${selectedActor.id === actor.id ? 'border-indigo-600 bg-indigo-50 shadow-md' : 'border-gray-200 hover:border-indigo-300 hover:shadow-sm bg-white'}`}>
                    <div onClick={(e) => startEditActor(e, actor)} className="absolute top-3 right-3 p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-100 rounded-lg opacity-0 group-hover:opacity-100 transition-all z-10"><Pencil size={14} /></div>
                    <div className="text-3xl mb-2">{actor.icon}</div>
                    <div className="text-gray-900 mb-1">{actor.name}</div>
                    <div className="text-gray-500 line-clamp-2">{actor.style}</div>
                    {selectedActor.id === actor.id && <div className="absolute bottom-3 right-3 text-indigo-600"><CheckCircle2 size={18} /></div>}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Step 3-5: 导演参数 */}
          <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
              <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Palette size={18} className="text-indigo-600" />
              </div>
              <div>
                <h2 className="text-gray-900 text-base font-semibold">Step 3-5: 导演参数</h2>
                <p className="text-gray-500 text-sm">设置视频风格、情感和语调</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium flex items-center gap-1.5">
                  <Video size={13} className="text-indigo-600" /> 视频风格
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={selectedStyle.id} onChange={(e) => setSelectedStyle(STYLE_PRESETS.find(s => s.id === e.target.value)!)}>
                  {STYLE_PRESETS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium flex items-center gap-1.5">
                  <Smile size={13} className="text-indigo-600" /> 人物情感
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={selectedEmotion.id} onChange={(e) => setSelectedEmotion(EMOTION_PRESETS.find(t => t.id === e.target.value)!)}>
                  {EMOTION_PRESETS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm font-medium flex items-center gap-1.5">
                  <Mic size={13} className="text-indigo-600" /> 语音语调
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" value={selectedVoice.id} onChange={(e) => setSelectedVoice(VOICE_PRESETS.find(v => v.id === e.target.value)!)}>
                  {VOICE_PRESETS.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-6">
              <div className="flex justify-between items-center mb-3">
                <label className="text-gray-700 text-sm font-medium flex items-center gap-1.5">
                  <ImageIcon size={13} className="text-indigo-600" /> 场景描述 <span className="text-gray-500 font-normal">(可选)</span>
                </label>
                <button onClick={handleGenerateScene} className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-all text-sm">
                  <Sparkles size={13} /> AI生成场景
                </button>
              </div>
              <div className="relative">
                <textarea value={sceneDescription} onChange={(e) => setSceneDescription(e.target.value)} placeholder={`如果不填写，将使用"${selectedStyle.name}"的默认环境配置。您可以输入如：'午后的咖啡馆，阳光透过落地窗...'`} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none h-20 resize-none transition-all" />
                {sceneDescription && (
                  <button onClick={() => setSceneDescription('')} className="absolute bottom-2 right-2 text-gray-500 hover:text-gray-700 bg-white hover:bg-gray-50 px-2 py-1 rounded-md shadow-sm border border-gray-200 transition-all text-xs">清除</button>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-6">
              <label className="block text-gray-700 mb-3 text-sm font-medium flex items-center gap-1.5">
                <Ban size={13} className="text-red-600" /> 负面提示词 <span className="text-gray-500 font-normal">(点击选择想要规避的元素)</span>
              </label>
              <div className="flex flex-wrap gap-2.5">
                {NEGATIVE_PROMPTS.map(tag => {
                  const isSelected = selectedNegativeTags.includes(tag.id);
                  const colorStyles = {
                    red: {
                      selected: 'bg-red-50 text-red-600 border-red-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-red-200 hover:border-red-300 hover:bg-red-50/50'
                    },
                    orange: {
                      selected: 'bg-orange-50 text-orange-600 border-orange-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-orange-200 hover:border-orange-300 hover:bg-orange-50/50'
                    },
                    yellow: {
                      selected: 'bg-yellow-50 text-yellow-700 border-yellow-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-yellow-200 hover:border-yellow-300 hover:bg-yellow-50/50'
                    },
                    green: {
                      selected: 'bg-green-50 text-green-600 border-green-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-green-200 hover:border-green-300 hover:bg-green-50/50'
                    },
                    blue: {
                      selected: 'bg-blue-50 text-blue-600 border-blue-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-blue-200 hover:border-blue-300 hover:bg-blue-50/50'
                    },
                    purple: {
                      selected: 'bg-purple-50 text-purple-600 border-purple-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-purple-200 hover:border-purple-300 hover:bg-purple-50/50'
                    },
                    pink: {
                      selected: 'bg-pink-50 text-pink-600 border-pink-400 shadow-sm',
                      unselected: 'bg-white text-gray-600 border-pink-200 hover:border-pink-300 hover:bg-pink-50/50'
                    }
                  };
                  
                  const colorClass = isSelected 
                    ? colorStyles[tag.color as keyof typeof colorStyles].selected 
                    : colorStyles[tag.color as keyof typeof colorStyles].unselected;
                  
                  return (
                    <button
                      key={tag.id}
                      onClick={() => toggleNegativeTag(tag.id)}
                      className={`px-3 py-1.5 rounded-lg border-2 transition-all text-sm ${colorClass}`}
                    >
                      {tag.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step 6: 脚本生成 */}
          <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Type size={18} className="text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-gray-900 text-base font-semibold">Step 6: 脚本生成</h2>
                  <p className="text-gray-500 text-sm">AI智能生成分镜画面与台词</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={addScriptLine}
                  disabled={scriptLines.length >= 5}
                  className={`px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all text-sm ${scriptLines.length >= 5 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                  <Plus size={14} /> 增加分镜 ({scriptLines.length}/5)
                </button>
                <button onClick={handleGenerateScript} className="bg-indigo-600 text-white hover:bg-indigo-700 px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all shadow-sm hover:shadow-md text-sm">
                  <Sparkles size={14} /> AI 生成内容
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {scriptLines.map((line, index) => (
                <div key={line.id} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:border-gray-300 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600 bg-gray-100 px-2.5 py-1 rounded-lg flex items-center gap-1.5 text-sm">
                        <Clock size={12} /> {line.time || `分镜 ${index + 1}`}
                      </span>
                    </div>
                    {scriptLines.length > 1 && (
                      <button onClick={() => removeScriptLine(index)} className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-all" title="删除此分镜">
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="flex gap-2 items-start">
                      <span className="text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg whitespace-nowrap mt-0.5 text-sm font-medium">画面</span>
                      <textarea
                        value={line.scene}
                        onChange={(e) => { const n = [...scriptLines]; n[index].scene = e.target.value; setScriptLines(n); }}
                        className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-gray-700 resize-none h-14 transition-all"
                        placeholder="点击上方'AI生成'自动填充画面描述..."
                      />
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="text-purple-600 bg-purple-50 px-2.5 py-1 rounded-lg whitespace-nowrap mt-0.5 text-sm font-medium">动作</span>
                      <textarea
                        value={line.action}
                        onChange={(e) => { const n = [...scriptLines]; n[index].action = e.target.value; setScriptLines(n); }}
                        className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none text-gray-700 resize-none h-14 transition-all"
                        placeholder="AI 将生成演员动作描述..."
                      />
                    </div>
                    <div className="flex gap-2 items-start">
                      <span className="text-green-600 bg-green-50 px-2.5 py-1 rounded-lg whitespace-nowrap mt-0.5 text-sm font-medium">台词</span>
                      <textarea
                        value={line.dialogue}
                        onChange={(e) => { const n = [...scriptLines]; n[index].dialogue = e.target.value; setScriptLines(n); }}
                        className="flex-1 bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-gray-900 resize-none h-14 transition-all"
                        placeholder="AI 将生成口语化带货台词..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>


        </div>

        {/* 右侧：预览区 */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 space-y-6">
            {/* 操作按钮组 */}
            <div className="space-y-3">
              <button
                onClick={generatePrompts}
                className="w-full bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white px-6 py-3.5 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-xl hover:scale-[1.01] border border-slate-700"
              >
                <Zap className="animate-pulse" size={20} />
                <span className="font-medium">生成视频提示词</span>
              </button>
              
              <button
                onClick={handleFinalSubmit}
                disabled={!isPromptReady}
                className={`w-full px-6 py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg font-mono font-bold border-2 ${
                  isPromptReady
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-black shadow-green-500/20 hover:shadow-green-500/40 border-green-400 cursor-pointer'
                    : 'bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed opacity-60'
                }`}
                style={isPromptReady ? { textShadow: '0 1px 2px rgba(0,0,0,0.3)' } : {}}
              >
                <Zap size={20} className={isPromptReady ? 'animate-pulse' : ''} />
                <span>开始生成视频（消耗 10 Credits）</span>
              </button>
            </div>

            {/* Terminal 预览框 */}
            <div className="bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-green-500/20 flex flex-col max-h-[calc(100vh-120px)]">
              {/* Terminal Header */}
              <div className="bg-gradient-to-r from-slate-900 to-black px-5 py-3 flex items-center justify-between border-b border-green-500/30 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-400 font-mono text-sm">root@ai-director:~$</span>
                    <span className="text-green-300/60 font-mono text-sm">video_script.output</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {isPromptReady ? (
                    <span className="bg-green-500/10 text-green-400 px-3 py-1.5 rounded-md border border-green-500/30 flex items-center gap-1.5 font-mono text-xs animate-pulse">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-ping absolute"></div>
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span>READY</span>
                    </span>
                  ) : (
                    <span className="bg-slate-800 text-slate-500 px-3 py-1.5 rounded-md flex items-center gap-1.5 font-mono text-xs border border-slate-700">
                      <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                      <span>IDLE</span>
                    </span>
                  )}
                  <button className="text-green-500/60 hover:text-green-400 hover:bg-green-500/10 p-2 rounded-md transition-all border border-transparent hover:border-green-500/30" title="复制">
                    <Copy size={14} />
                  </button>
                </div>
              </div>
              
              {/* Terminal Body */}
              <div className="p-6 overflow-y-auto custom-scrollbar grow h-96 bg-black/95" style={{ fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace' }}>
                {chinesePrompt ? (
                  <div className="space-y-1">
                    <div className="text-green-500/40 font-mono text-xs mb-3 flex items-center gap-2">
                      <span>{'>'}</span>
                      <span>执行中... AI脚本生成完成</span>
                      <span className="animate-pulse">█</span>
                    </div>
                    <pre className="font-mono text-sm leading-relaxed text-green-400 whitespace-pre-wrap break-all tracking-wide" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.3)' }}>{chinesePrompt}</pre>
                    <div className="text-green-500/40 font-mono text-xs mt-4 flex items-center gap-2">
                      <span>{'>'}</span>
                      <span>输出完成</span>
                      <span className="animate-pulse">█</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="text-green-500/40 font-mono text-sm flex items-center gap-2">
                      <span>{'>'}</span>
                      <span>系统就绪，等待输入...</span>
                      <span className="animate-pulse">█</span>
                    </div>
                    <div className="text-green-500/20 font-mono text-xs mt-4 space-y-1">
                      <div>// 请点击上方按钮生成视频脚本</div>
                      <div>// AI Director v2.0 | Powered by Sora 2</div>
                      <div>// Ready to generate professional marketing videos</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

// 辅助组件：顶部导航栏
function NavBar({ 
  user, 
  setView, 
  active,
  isUserMenuOpen,
  setIsUserMenuOpen,
  selectedLanguage,
  setSelectedLanguage,
  onLogout
}: { 
  user: User; 
  setView: (view: any) => void; 
  active: string;
  isUserMenuOpen: boolean;
  setIsUserMenuOpen: (open: boolean) => void;
  selectedLanguage: 'zh' | 'en';
  setSelectedLanguage: (lang: 'zh' | 'en') => void;
  onLogout: () => void;
}) {
  const languageOptions = [
    { code: 'zh' as const, label: '中文', flag: '🇨🇳' },
    { code: 'en' as const, label: 'English', flag: '🇺🇸' }
  ];

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.user-menu-container')) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isUserMenuOpen, setIsUserMenuOpen]);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-6">
            <div onClick={() => setView('home')} className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">AI</div>
              <h1 className="text-gray-900">电商视频导演 <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full ml-1 border border-indigo-100">Pro</span></h1>
            </div>
            <button 
              onClick={() => setView('editor')}
              className={`px-4 py-2 rounded-lg transition-all ${active === 'editor' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              工作台
            </button>
          </div>
          <nav className="hidden md:flex gap-6">
            <button onClick={() => setView('editor')} className={`transition-colors ${active === 'editor' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}>工作台</button>
            <button onClick={() => setView('profile')} className={`transition-colors ${active === 'profile' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}>我的资产</button>
            <button onClick={() => setView('payment')} className={`transition-colors ${active === 'payment' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}>充值中心</button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
            <Zap size={14} className="text-yellow-500 fill-yellow-500" />
            <span className="text-gray-700">{user?.credits || 0} 点</span>
            <button onClick={() => setView('payment')} className="text-indigo-600 hover:underline ml-1">充值</button>
          </div>
          
          {/* User Menu Dropdown */}
          <div className="relative user-menu-container">
            <button 
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden cursor-pointer border border-gray-200 hover:ring-2 hover:ring-indigo-200 transition-all"
            >
              <img src={user?.avatar} alt="User" className="w-full h-full object-cover" />
            </button>

            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* User Info Section */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <img src={user?.avatar} alt="User" className="w-10 h-10 rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 truncate">{user?.name}</p>
                      <p className="text-gray-500 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-1">
                  {/* 个人中心 */}
                  <button
                    onClick={() => {
                      setView('profile');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 text-gray-700"
                  >
                    <UserIcon size={18} className="text-gray-500" />
                    <span>个人中心</span>
                  </button>

                  {/* 网站语言 */}
                  <div className="px-4 py-2.5 hover:bg-gray-50">
                    <div className="flex items-center gap-3 mb-2">
                      <Globe size={18} className="text-gray-500" />
                      <span className="text-gray-700">网站语言</span>
                    </div>
                    <div className="ml-7 space-y-1">
                      {languageOptions.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => setSelectedLanguage(lang.code)}
                          className={`w-full px-3 py-1.5 rounded text-left transition-colors flex items-center gap-2 ${
                            selectedLanguage === lang.code
                              ? 'bg-indigo-50 text-indigo-600'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          <span>{lang.flag}</span>
                          <span className="flex-1">{lang.label}</span>
                          {selectedLanguage === lang.code && (
                            <Check size={14} className="text-indigo-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 分隔线 */}
                  <div className="my-1 border-t border-gray-100"></div>

                  {/* 登出 */}
                  <button
                    onClick={onLogout}
                    className="w-full px-4 py-2.5 text-left hover:bg-red-50 transition-colors flex items-center gap-3 text-red-600"
                  >
                    <LogOut size={18} />
                    <span>登出</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
