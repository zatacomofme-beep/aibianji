import React, { useState } from 'react';
import { ArrowLeft, Upload, Sparkles, Copy, Trash2 } from 'lucide-react';
import type { User as UserType } from '../App';

type VideoCreationWorkflowProps = {
  user: UserType;
  setUser: (user: UserType) => void;
  onBack: () => void;
};

export type ScriptShot = {
  id: number;
  scene: string;
  action: string;
  dialogue: string;
  duration: number;
};

const targetMarkets = [
  { value: 'us', label: '美国 US', culture: 'Direct, enthusiastic' },
  { value: 'gb', label: '英国 GB', culture: 'Sophisticated, witty' },
  { value: 'jp', label: '日本 JP', culture: 'Kawaii, detailed' },
  { value: 'au', label: '澳大利亚 AU', culture: 'Casual, outdoor' },
  { value: 'mx', label: '墨西哥 MX', culture: 'Passionate, vibrant' },
  { value: 'ar', label: '阿根廷 AR', culture: 'Expressive, passionate' },
  { value: 'cn', label: '中国 CN', culture: 'Value-driven, practical' },
  { value: 'th', label: '泰国 TH', culture: 'Friendly, warm' },
  { value: 'vn', label: '越南 VN', culture: 'Dynamic, youthful' },
  { value: 'my', label: '马来西亚 MY', culture: 'Multicultural, friendly' },
  { value: 'id', label: '印尼 ID', culture: 'Diverse, social' },
  { value: 'sg', label: '新加坡 SG', culture: 'Modern, cosmopolitan' },
  { value: 'ph', label: '菲律宾 PH', culture: 'Fun-loving, warm' },
];

export default function VideoCreationWorkflow({ user, setUser, onBack }: VideoCreationWorkflowProps) {
  const [showGenerating, setShowGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Form state
  const [productImages, setProductImages] = useState<string[]>([]);
  const [productName, setProductName] = useState('');
  const [productMaterial, setProductMaterial] = useState('');
  const [productSize, setProductSize] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [sellingPoints, setSellingPoints] = useState('');
  const [selectedActor, setSelectedActor] = useState<'lily' | 'david' | null>(null);
  const [videoStyle, setVideoStyle] = useState('');
  const [voiceTone, setVoiceTone] = useState('');
  const [language, setLanguage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [scriptShots, setScriptShots] = useState<ScriptShot[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setProductImages([...productImages, ...newImages].slice(0, 3));
    }
  };

  const removeImage = (index: number) => {
    setProductImages(productImages.filter((_, i) => i !== index));
  };

  const handleAIGenerate = () => {
    const generatedShots: ScriptShot[] = [
      {
        id: 1,
        scene: '画面',
        action: `镜头特写${productName || '产品'}，展示其精致的外观和材质`,
        dialogue: `大家好！今天给大家带来一款超棒的${productName || '产品'}`,
        duration: 5,
      },
      {
        id: 2,
        scene: '画面',
        action: `演员手持${productName || '产品'}，展示使用场景`,
        dialogue: `这款${productName || '产品'}${sellingPoints || '质量超好，性价比很高'}`,
        duration: 5,
      },
      {
        id: 3,
        scene: '画面',
        action: '展示产品细节特写，强调核心卖点',
        dialogue: '现在下单还有优惠，千万不要错过哦！',
        duration: 5,
      },
    ];
    setScriptShots(generatedShots);
  };

  const addShot = () => {
    const newShot: ScriptShot = {
      id: scriptShots.length + 1,
      scene: '画面',
      action: '',
      dialogue: '',
      duration: 5,
    };
    setScriptShots([...scriptShots, newShot]);
  };

  const updateShot = (id: number, field: 'action' | 'dialogue', value: string) => {
    setScriptShots(scriptShots.map((shot) => (shot.id === id ? { ...shot, [field]: value } : shot)));
  };

  const removeShot = (id: number) => {
    setScriptShots(scriptShots.filter((shot) => shot.id !== id));
  };

  const handleGenerate = () => {
    if (user.credits < 10) {
      alert('Credits 不足，请充值');
      return;
    }

    setShowGenerating(true);

    setTimeout(() => {
      setUser({ ...user, credits: user.credits - 10 });
      setShowGenerating(false);
      setShowPreview(true);
    }, 5000);
  };

  const getPreviewLanguage = () => {
    if (language === 'cantonese') return '粤语';
    if (language === 'mandarin') return '普通话';
    if (language === 'english') return '英语';
    if (language === 'japanese') return '日语';
    return '';
  };

  if (showPreview) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-gray-900">视频生成完成</h1>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Credits:</span>
                <span className="text-purple-600">{user.credits}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-8">
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="aspect-video bg-gray-900 rounded-lg mb-6 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <p>视频预览区域</p>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all">
                下载视频
              </button>
              <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                分享视频
              </button>
            </div>

            <div className="flex justify-between pt-6 border-t border-gray-200">
              <button
                onClick={onBack}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                返回仪表板
              </button>
              <button
                onClick={() => {
                  setShowPreview(false);
                  setProductImages([]);
                  setProductName('');
                  setProductMaterial('');
                  setProductSize('');
                  setTargetMarket('');
                  setSellingPoints('');
                  setSelectedActor(null);
                  setVideoStyle('');
                  setVoiceTone('');
                  setLanguage('');
                  setCustomPrompt('');
                  setScriptShots([]);
                }}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                创建新视频
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (showGenerating) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-gray-900 mb-2">AI 正在生成视频...</h2>
          <p className="text-gray-600">预计需要 30-60 秒，请稍候</p>
        </div>
      </div>
    );
  }

  const canGenerate =
    productName &&
    selectedActor &&
    videoStyle &&
    language &&
    scriptShots.length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span>返回仪表板</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-gray-600">Credits:</span>
              <span className="text-purple-600">{user.credits}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Left/Right Layout */}
      <main className="flex h-[calc(100vh-73px)]">
        {/* Left Side - Input Form */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="max-w-3xl">
            {/* Step 1: Product Info */}
            <div className="mb-6">
              <h2 className="text-gray-900 mb-4">Step 1: 商品档案（图生视频）</h2>

              {/* Image Upload */}
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  上传商品图（支持1-3张，建议包含使用场景/细节/包装）
                </label>
                <div className="flex gap-3">
                  {[0, 1, 2].map((index) => (
                    <div key={index} className="relative">
                      {productImages[index] ? (
                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden relative group">
                          <img
                            src={productImages[index]}
                            alt={`Product ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            onClick={() => removeImage(index)}
                            className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : (
                        <label className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-400 transition-colors">
                          <Upload size={20} className="text-gray-400 mb-1" />
                          <span className="text-gray-400">图 {index + 1}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Form */}
              <div className="space-y-3">
                <div>
                  <label className="block text-gray-700 mb-1">商品名称</label>
                  <input
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="智能恒温保温杯"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">材质</label>
                  <input
                    type="text"
                    value={productMaterial}
                    onChange={(e) => setProductMaterial(e.target.value)}
                    placeholder="医用级硅胶、防烫双层保温"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">尺寸/颜色</label>
                  <input
                    type="text"
                    value={productSize}
                    onChange={(e) => setProductSize(e.target.value)}
                    placeholder="350ml, 高15cm, 单手可握"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">目标国家/市场</label>
                  <select
                    value={targetMarket}
                    onChange={(e) => setTargetMarket(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">请选择</option>
                    {targetMarkets.map((market) => (
                      <option key={market.value} value={market.value}>
                        {market.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">
                    核心卖点（AI将基于此生成营销话术）
                  </label>
                  <textarea
                    value={sellingPoints}
                    onChange={(e) => setSellingPoints(e.target.value)}
                    placeholder="5秒恒温、上班族最爱、冬天不凉嘴"
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>

            {/* Step 2: Virtual Actor */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-gray-900">Step 2: 选择/创建虚拟演员</h2>
                <button className="text-purple-600 hover:text-purple-700">+ 新建角色</button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedActor('lily')}
                  className={`p-3 border-2 rounded-lg text-left transition-all ${
                    selectedActor === 'lily'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-xl mb-1">👧</div>
                  <h3 className="text-gray-900 mb-1">Lily</h3>
                  <p className="text-gray-600">亚裔女演员、淡妆、清新热情</p>
                </button>

                <button
                  onClick={() => setSelectedActor('david')}
                  className={`p-3 border-2 rounded-lg text-left transition-all ${
                    selectedActor === 'david'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="text-xl mb-1">🧑</div>
                  <h3 className="text-gray-900 mb-1">David</h3>
                  <p className="text-gray-600">五官立体、商务装、专业稳重</p>
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>

            {/* Step 3-5: Director Params */}
            <div className="mb-6">
              <h2 className="text-gray-900 mb-4">Step 3-5: 导演参数设置</h2>

              <div className="space-y-3">
                <div>
                  <label className="block text-gray-700 mb-1">视频风格</label>
                  <select
                    value={videoStyle}
                    onChange={(e) => setVideoStyle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">请选择</option>
                    <option value="tiktok">TikTok白牌 / Vlog风</option>
                    <option value="tvc">TVC广告风</option>
                    <option value="lifestyle">Lifestyle生活方式</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">人物基调</label>
                  <select
                    value={voiceTone}
                    onChange={(e) => setVoiceTone(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">请选择</option>
                    <option value="enthusiastic">激情/乐观</option>
                    <option value="professional">专业/可信</option>
                    <option value="casual">轻松/随意</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">语言语速</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">请选择</option>
                    <option value="mandarin">普通话 - 快速</option>
                    <option value="cantonese">粤语 - 快速</option>
                    <option value="english">英语 - 快速</option>
                    <option value="japanese">日语 - 快速</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">场景提示（可选）</label>
                  <textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder='如："午后的咖啡馆，阳光透过玻璃照射"'
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>

            {/* Step 6: Script */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-gray-900">Step 6: AI 生成脚本与台词</h2>
                <div className="flex gap-2">
                  <button
                    onClick={addShot}
                    className="text-gray-600 hover:text-gray-900"
                    disabled={scriptShots.length >= 5}
                  >
                    + 增加分镜 ({scriptShots.length}/5)
                  </button>
                  <button
                    onClick={handleAIGenerate}
                    className="px-3 py-1 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-1"
                  >
                    <Sparkles size={14} />
                    AI 生成
                  </button>
                </div>
              </div>

              {scriptShots.length === 0 ? (
                <button
                  onClick={handleAIGenerate}
                  className="w-full py-6 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-purple-400 hover:text-purple-600 transition-colors"
                >
                  点击生成默认分镜
                </button>
              ) : (
                <div className="space-y-3">
                  {scriptShots.map((shot, index) => (
                    <div key={shot.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-500">
                          ⏱ {index * 5}-{(index + 1) * 5}s
                        </span>
                        <button
                          onClick={() => removeShot(shot.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={shot.action}
                          onChange={(e) => updateShot(shot.id, 'action', e.target.value)}
                          placeholder="画面描述..."
                          className="w-full px-2 py-1 border border-gray-200 rounded text-blue-600 focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                        <input
                          type="text"
                          value={shot.dialogue}
                          onChange={(e) => updateShot(shot.id, 'dialogue', e.target.value)}
                          placeholder="台词内容..."
                          className="w-full px-2 py-1 border border-gray-200 rounded text-green-600 focus:outline-none focus:ring-1 focus:ring-purple-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`w-full py-3 rounded-lg transition-all flex items-center justify-center gap-2 ${
                canGenerate
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Sparkles size={20} />
              <span>生成视频（消耗 10 Credits）</span>
            </button>
          </div>
        </div>

        {/* Right Side - Preview Panel */}
        <div className="w-[400px] bg-gray-900 text-white p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3>视频脚本预览</h3>
            <button className="text-gray-400 hover:text-white">
              <Copy size={18} />
            </button>
          </div>

          <div className="space-y-4">
            {productName ? (
              <div>
                <p className="text-gray-400 mb-1">商品名称</p>
                <p className="text-white">{productName}</p>
              </div>
            ) : null}

            {productMaterial ? (
              <div>
                <p className="text-gray-400 mb-1">材质</p>
                <p className="text-white">{productMaterial}</p>
              </div>
            ) : null}

            {targetMarket ? (
              <div>
                <p className="text-gray-400 mb-1">目标市场</p>
                <p className="text-white">
                  {targetMarkets.find((m) => m.value === targetMarket)?.label}
                </p>
              </div>
            ) : null}

            {sellingPoints ? (
              <div>
                <p className="text-gray-400 mb-1">核心卖点</p>
                <p className="text-white">{sellingPoints}</p>
              </div>
            ) : null}

            {selectedActor ? (
              <div>
                <p className="text-gray-400 mb-1">虚拟演员</p>
                <p className="text-white">
                  {selectedActor === 'lily' ? 'Lily - 亚裔女演员' : 'David - 商务男性'}
                </p>
              </div>
            ) : null}

            {videoStyle ? (
              <div>
                <p className="text-gray-400 mb-1">视频风格</p>
                <p className="text-white">
                  {videoStyle === 'tiktok'
                    ? 'TikTok白牌 / Vlog风'
                    : videoStyle === 'tvc'
                    ? 'TVC广告风'
                    : 'Lifestyle生活方式'}
                </p>
              </div>
            ) : null}

            {language ? (
              <div>
                <p className="text-gray-400 mb-1">语言</p>
                <p className="text-white">{getPreviewLanguage()}</p>
              </div>
            ) : null}

            {scriptShots.length > 0 ? (
              <div>
                <p className="text-gray-400 mb-2">分镜脚本</p>
                <div className="space-y-2">
                  {scriptShots.map((shot, index) => (
                    <div key={shot.id} className="bg-gray-800 rounded p-3">
                      <p className="text-gray-400 mb-1">
                        {index * 5}-{(index + 1) * 5}s
                      </p>
                      {shot.action && <p className="text-blue-400">📹 {shot.action}</p>}
                      {shot.dialogue && <p className="text-green-400">💬 {shot.dialogue}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {!productName &&
              !selectedActor &&
              !videoStyle &&
              !language &&
              scriptShots.length === 0 && (
                <div className="text-center text-gray-500 py-12">
                  请在左侧填写信息生成预览...
                </div>
              )}
          </div>
        </div>
      </main>
    </div>
  );
}
