import React, { useState } from 'react';
import { Film, Sparkles, Edit3, Plus, Trash2 } from 'lucide-react';
import type { ScriptShot, ProductInfo, DirectorParams } from './VideoCreationWorkflow';

type Step4Props = {
  productInfo: ProductInfo;
  directorParams: DirectorParams;
  data: ScriptShot[];
  onNext: (data: ScriptShot[]) => void;
  onPrev: () => void;
};

const shotTemplates = {
  1: [
    {
      id: 1,
      scene: '产品特写',
      action: '镜头缓慢推进，展示产品细节',
      dialogue: '这就是解决您问题的完美方案！',
      duration: 15,
    },
  ],
  3: [
    {
      id: 1,
      scene: '产品展示',
      action: '演员手持产品，微笑展示',
      dialogue: '大家好！今天要为大家介绍这款神奇的产品',
      duration: 5,
    },
    {
      id: 2,
      scene: '痛点场景',
      action: '演员模拟使用场景，解决问题',
      dialogue: '是不是经常遇到这样的困扰？有了它，一切都变得简单！',
      duration: 5,
    },
    {
      id: 3,
      scene: '行动号召',
      action: '演员对镜头，充满热情',
      dialogue: '立即下单，改变从现在开始！',
      duration: 5,
    },
  ],
  5: [
    {
      id: 1,
      scene: 'Hook 吸引',
      action: '演员突然出现，抓住注意力',
      dialogue: '等等！在你划走之前，看看这个！',
      duration: 3,
    },
    {
      id: 2,
      scene: '痛点揭示',
      action: '展示用户常见问题场景',
      dialogue: '你是否也遇到过这种情况？',
      duration: 3,
    },
    {
      id: 3,
      scene: '解决方案',
      action: '演员展示产品功能',
      dialogue: '这款产品专门为解决这个问题而设计',
      duration: 4,
    },
    {
      id: 4,
      scene: '结果呈现',
      action: '使用产品后的效果展示',
      dialogue: '看看效果多么惊人！',
      duration: 3,
    },
    {
      id: 5,
      scene: '核心 CTA',
      action: '演员指向链接位置',
      dialogue: '点击下方链接，立即拥有！',
      duration: 2,
    },
  ],
};

export default function Step4SmartScript({
  productInfo,
  directorParams,
  data,
  onNext,
  onPrev,
}: Step4Props) {
  const [shotCount, setShotCount] = useState(data.length || 3);
  const [shots, setShots] = useState<ScriptShot[]>(
    data.length > 0 ? data : shotTemplates[3 as keyof typeof shotTemplates]
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const generateScript = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const template = shotTemplates[shotCount as keyof typeof shotTemplates] || shotTemplates[3];
      
      // Customize based on product info and market
      const customizedShots = template.map((shot) => ({
        ...shot,
        dialogue: shot.dialogue.replace('产品', productInfo.name),
      }));

      setShots(customizedShots);
      setIsGenerating(false);
    }, 2000);
  };

  const updateShot = (id: number, field: keyof ScriptShot, value: string | number) => {
    setShots(shots.map((shot) => (shot.id === id ? { ...shot, [field]: value } : shot)));
  };

  const addShot = () => {
    const newShot: ScriptShot = {
      id: shots.length + 1,
      scene: '新场景',
      action: '描述演员动作',
      dialogue: '台词内容',
      duration: 3,
    };
    setShots([...shots, newShot]);
    setShotCount(shots.length + 1);
  };

  const removeShot = (id: number) => {
    if (shots.length > 1) {
      setShots(shots.filter((shot) => shot.id !== id));
      setShotCount(shots.length - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(shots);
  };

  const totalDuration = shots.reduce((sum, shot) => sum + shot.duration, 0);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Step 4: 智能分镜脚本</h2>
          <p className="text-gray-600">
            AI 将根据产品信息和目标市场自动生成专业的分镜脚本
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Shot Count Selection */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <label className="flex items-center gap-2 text-gray-900 mb-2">
                  <Film size={20} />
                  分镜数量
                </label>
                <p className="text-gray-600">选择分镜数量，AI 将自动生成对应的脚本结构</p>
              </div>
              <button
                type="button"
                onClick={generateScript}
                disabled={isGenerating}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-purple-400"
              >
                <Sparkles size={18} className={isGenerating ? 'animate-spin' : ''} />
                {isGenerating ? '生成中...' : 'AI 生成脚本'}
              </button>
            </div>

            <div className="flex gap-3">
              {[1, 3, 5].map((count) => (
                <label
                  key={count}
                  className={`flex-1 border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    shotCount === count
                      ? 'border-purple-600 bg-white'
                      : 'border-purple-200 hover:border-purple-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="shotCount"
                    value={count}
                    checked={shotCount === count}
                    onChange={(e) => setShotCount(parseInt(e.target.value))}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <div className="text-purple-600 mb-1">{count} 镜</div>
                    <div className="text-gray-600">
                      {count === 1 && '单一卖点'}
                      {count === 3 && '经典三段式'}
                      {count === 5 && '完整故事线'}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Script Timeline */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-700">总时长</span>
              <span className="text-purple-600">{totalDuration}秒</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
              {shots.map((shot, index) => (
                <div
                  key={shot.id}
                  className="h-full"
                  style={{
                    width: `${(shot.duration / totalDuration) * 100}%`,
                    backgroundColor: `hsl(${(index * 360) / shots.length}, 70%, 60%)`,
                  }}
                  title={`镜头 ${index + 1}: ${shot.duration}秒`}
                />
              ))}
            </div>
          </div>

          {/* Script Shots */}
          <div className="space-y-4">
            {shots.map((shot, index) => (
              <div
                key={shot.id}
                className="border-2 border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                      style={{
                        backgroundColor: `hsl(${(index * 360) / shots.length}, 70%, 60%)`,
                      }}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <input
                        type="text"
                        value={shot.scene}
                        onChange={(e) => updateShot(shot.id, 'scene', e.target.value)}
                        className="text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-purple-500 focus:outline-none px-2 py-1"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-gray-600">时长:</span>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={shot.duration}
                        onChange={(e) =>
                          updateShot(shot.id, 'duration', parseInt(e.target.value) || 3)
                        }
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <span className="text-gray-600">秒</span>
                    </div>
                    {shots.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeShot(shot.id)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Film size={16} />
                      画面描述
                    </label>
                    <textarea
                      value={shot.action}
                      onChange={(e) => updateShot(shot.id, 'action', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="描述镜头中的场景、演员动作等..."
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-gray-700 mb-2">
                      <Edit3 size={16} />
                      台词内容
                    </label>
                    <textarea
                      value={shot.dialogue}
                      onChange={(e) => updateShot(shot.id, 'dialogue', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="演员在此镜头中的台词..."
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Shot Button */}
          <button
            type="button"
            onClick={addShot}
            className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-purple-500 hover:text-purple-600 hover:bg-purple-50 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            添加新分镜
          </button>

          {/* Market Culture Adaptation Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h4 className="text-blue-900 mb-2">
              🌍 文化适配建议 (目标市场: {productInfo.targetMarket})
            </h4>
            <div className="text-blue-700">
              {productInfo.targetMarket === 'us' && (
                <p>美国市场：使用热情、直接的表达，如"OMG Amazing!"、"Game changer!"</p>
              )}
              {productInfo.targetMarket === 'jp' && (
                <p>日本市场：强调"Kawaii"、细节和品质，使用温和、礼貌的表达</p>
              )}
              {productInfo.targetMarket === 'global' && (
                <p>全球市场：使用通用的专业表达，SaaS/Tech风格，避免地域文化特色</p>
              )}
              {!['us', 'jp', 'global'].includes(productInfo.targetMarket) && (
                <p>根据目标市场文化特点调整表达方式和演出风格</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              完成智能分镜脚本
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
