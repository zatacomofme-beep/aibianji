import React, { useState } from 'react';
import { Sparkles, User, RefreshCw } from 'lucide-react';
import type { ActorInfo, ProductInfo } from './VideoCreationWorkflow';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Step2Props = {
  productInfo: ProductInfo;
  data: ActorInfo | null;
  onNext: (data: ActorInfo) => void;
  onPrev: () => void;
};

const actorPresets = [
  {
    gender: '女性',
    age: '25-35岁',
    ethnicity: '亚洲',
    style: 'Professional & Modern',
    image: 'https://images.unsplash.com/photo-1581065178026-390bc4e78dad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2NDMwMjIzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    gender: '男性',
    age: '30-40岁',
    ethnicity: '白人',
    style: 'Business Confident',
    image: 'https://images.unsplash.com/photo-1758599543129-f12d83d5dbae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NjQxODkxNjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    gender: '女性',
    age: '20-30岁',
    ethnicity: '白人',
    style: 'Friendly & Approachable',
    image: 'https://images.unsplash.com/photo-1546961329-78bef0414d7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MjMxNzYwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    gender: '多样化',
    age: '25-35岁',
    ethnicity: '混合',
    style: 'Cyberpunk Aesthetic',
    image: 'https://images.unsplash.com/photo-1676810052606-a1664d2d5dfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtb2RlbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2NDI1NDAyOHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export default function Step2VirtualActor({ productInfo, data, onNext, onPrev }: Step2Props) {
  const [formData, setFormData] = useState<ActorInfo>(
    data || {
      gender: '女性',
      age: '25-35岁',
      ethnicity: '亚洲',
      style: 'Professional & Modern',
      prompt: '',
      previewImage: actorPresets[0].image,
    }
  );

  const [isGenerating, setIsGenerating] = useState(false);

  const generateAIPrompt = () => {
    setIsGenerating(true);

    // Simulate AI generation
    setTimeout(() => {
      const prompt = `A ${formData.age} ${formData.ethnicity.toLowerCase()} ${formData.gender.toLowerCase()} with ${formData.style.toLowerCase()} aesthetic, featuring in a commercial videography for ${productInfo.name}. Professional lighting, 8k resolution, photorealistic, commercial grade quality. The person has a confident and engaging presence, perfect for e-commerce product demonstration.`;

      setFormData({ ...formData, prompt });
      setIsGenerating(false);
    }, 1500);
  };

  const selectPreset = (preset: typeof actorPresets[0]) => {
    setFormData({
      gender: preset.gender,
      age: preset.age,
      ethnicity: preset.ethnicity,
      style: preset.style,
      prompt: '',
      previewImage: preset.image,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.prompt) {
      generateAIPrompt();
      return;
    }
    onNext(formData);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Step 2: 虚拟演员</h2>
          <p className="text-gray-600">
            选择或自定义符合品牌形象的虚拟演员，AI 将生成专业的演员形象
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Preset Selection */}
          <div>
            <label className="block text-gray-900 mb-4">快速选择预设</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {actorPresets.map((preset, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectPreset(preset)}
                  className={`relative rounded-xl overflow-hidden border-3 transition-all ${
                    formData.style === preset.style
                      ? 'border-purple-600 ring-2 ring-purple-600'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="aspect-[3/4]">
                    <ImageWithFallback
                      src={preset.image}
                      alt={preset.style}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <div className="text-white">{preset.style}</div>
                    <div className="text-white/80">
                      {preset.gender} · {preset.age}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Parameters */}
          <div className="border-t border-gray-200 pt-8">
            <label className="block text-gray-900 mb-4">自定义演员特征</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 mb-2">性别</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="女性">女性</option>
                  <option value="男性">男性</option>
                  <option value="多样化">多样化</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">年龄段</label>
                <select
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="18-25岁">18-25岁</option>
                  <option value="25-35岁">25-35岁</option>
                  <option value="30-40岁">30-40岁</option>
                  <option value="40-50岁">40-50岁</option>
                  <option value="50+岁">50+岁</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">族裔</label>
                <select
                  value={formData.ethnicity}
                  onChange={(e) => setFormData({ ...formData, ethnicity: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="亚洲">亚洲</option>
                  <option value="白人">白人</option>
                  <option value="黑人">黑人</option>
                  <option value="拉丁裔">拉丁裔</option>
                  <option value="混合">混合</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">风格</label>
                <input
                  type="text"
                  value={formData.style}
                  onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                  placeholder="例如：Professional & Modern"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* AI Generated Prompt */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-purple-600" size={24} />
                <h3 className="text-gray-900">Textual DNA Prompt</h3>
              </div>
              <button
                type="button"
                onClick={generateAIPrompt}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:bg-purple-400"
              >
                <RefreshCw size={16} className={isGenerating ? 'animate-spin' : ''} />
                {isGenerating ? '生成中...' : formData.prompt ? '重新生成' : '生成 Prompt'}
              </button>
            </div>

            {formData.prompt ? (
              <div>
                <textarea
                  value={formData.prompt}
                  onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 border border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white"
                />
                <p className="text-purple-700 mt-2">
                  ✨ 可以手动编辑 Prompt 以获得更精准的演员形象
                </p>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <User size={48} className="mx-auto mb-3 text-gray-400" />
                <p>点击"生成 Prompt"按钮，AI 将根据您的选择生成演员描述</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              {!formData.prompt ? '生成 Prompt 并继续' : '完成虚拟演员设置'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
