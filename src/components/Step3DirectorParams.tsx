import React, { useState } from 'react';
import { Video, Globe, Gauge, Clock, X } from 'lucide-react';
import type { DirectorParams } from './VideoCreationWorkflow';

type Step3Props = {
  data: DirectorParams | null;
  onNext: (data: DirectorParams) => void;
  onPrev: () => void;
};

const videoStyles = [
  {
    value: 'tiktok',
    label: 'TikTok Vlog',
    description: '轻松、有趣、接地气',
    icon: '📱',
  },
  {
    value: 'tvc',
    label: 'TVC 广告',
    description: '专业、高端、品牌感',
    icon: '🎬',
  },
  {
    value: 'lifestyle',
    label: 'Lifestyle',
    description: '生活化、温馨、场景化',
    icon: '🏡',
  },
  {
    value: 'tech',
    label: 'Tech Review',
    description: '科技感、专业、详细',
    icon: '💻',
  },
];

const languages = [
  { value: 'zh-CN', label: '中文 (普通话)', flag: '🇨🇳' },
  { value: 'zh-HK', label: '中文 (粤语)', flag: '🇭🇰' },
  { value: 'en-US', label: 'English (US)', flag: '🇺🇸' },
  { value: 'en-GB', label: 'English (UK)', flag: '🇬🇧' },
  { value: 'ja-JP', label: '日本語', flag: '🇯🇵' },
  { value: 'ko-KR', label: '한국어', flag: '🇰🇷' },
  { value: 'es-ES', label: 'Español', flag: '🇪🇸' },
  { value: 'de-DE', label: 'Deutsch', flag: '🇩🇪' },
];

const presetNegativePrompts = [
  'blurry',
  'low quality',
  'pixelated',
  'distorted face',
  'bad anatomy',
  'watermark',
  'text overlay',
  'duplicate',
  'mutation',
  'disfigured',
  'ugly',
  'poorly drawn',
  'extra limbs',
  'missing limbs',
  'bad proportions',
  'cropped',
  'worst quality',
  'low resolution',
  'jpeg artifacts',
  'out of frame',
];

export default function Step3DirectorParams({ data, onNext, onPrev }: Step3Props) {
  const [formData, setFormData] = useState<DirectorParams>(
    data || {
      videoStyle: 'tiktok',
      language: 'zh-CN',
      speed: 'normal',
      duration: 15,
      negativePrompts: [
        'blurry',
        'low quality',
        'distorted face',
        'bad anatomy',
        'watermark',
      ],
    }
  );

  const [customNegative, setCustomNegative] = useState('');

  const toggleNegativePrompt = (prompt: string) => {
    if (formData.negativePrompts.includes(prompt)) {
      setFormData({
        ...formData,
        negativePrompts: formData.negativePrompts.filter((p) => p !== prompt),
      });
    } else {
      setFormData({
        ...formData,
        negativePrompts: [...formData.negativePrompts, prompt],
      });
    }
  };

  const addCustomNegative = () => {
    if (customNegative.trim() && !formData.negativePrompts.includes(customNegative.trim())) {
      setFormData({
        ...formData,
        negativePrompts: [...formData.negativePrompts, customNegative.trim()],
      });
      setCustomNegative('');
    }
  };

  const removeNegativePrompt = (prompt: string) => {
    setFormData({
      ...formData,
      negativePrompts: formData.negativePrompts.filter((p) => p !== prompt),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Step 3: 导演参数</h2>
          <p className="text-gray-600">设置视频风格、语言、语速等关键参数</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Video Style */}
          <div>
            <label className="flex items-center gap-2 text-gray-900 mb-4">
              <Video size={20} />
              视频风格
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {videoStyles.map((style) => (
                <label
                  key={style.value}
                  className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                    formData.videoStyle === style.value
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="videoStyle"
                    value={style.value}
                    checked={formData.videoStyle === style.value}
                    onChange={(e) =>
                      setFormData({ ...formData, videoStyle: e.target.value })
                    }
                    className="sr-only"
                  />
                  <div className="text-center">
                    <div className="text-3xl mb-2">{style.icon}</div>
                    <div className="text-gray-900 mb-1">{style.label}</div>
                    <div className="text-gray-500">{style.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="flex items-center gap-2 text-gray-900 mb-4">
              <Globe size={20} />
              语言选择
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {languages.map((lang) => (
                <label
                  key={lang.value}
                  className={`border-2 rounded-lg p-3 cursor-pointer transition-all ${
                    formData.language === lang.value
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="language"
                    value={lang.value}
                    checked={formData.language === lang.value}
                    onChange={(e) =>
                      setFormData({ ...formData, language: e.target.value })
                    }
                    className="sr-only"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="text-gray-900">{lang.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Speed & Duration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-4">
                <Gauge size={20} />
                语速
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['slow', 'normal', 'fast'].map((speed) => (
                  <label
                    key={speed}
                    className={`border-2 rounded-lg p-3 cursor-pointer transition-all text-center ${
                      formData.speed === speed
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="speed"
                      value={speed}
                      checked={formData.speed === speed}
                      onChange={(e) =>
                        setFormData({ ...formData, speed: e.target.value })
                      }
                      className="sr-only"
                    />
                    <span className="text-gray-900 capitalize">
                      {speed === 'slow' ? '慢速' : speed === 'normal' ? '普通' : '快速'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-900 mb-4">
                <Clock size={20} />
                视频时长 (秒)
              </label>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={formData.duration}
                onChange={(e) =>
                  setFormData({ ...formData, duration: parseInt(e.target.value) })
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-gray-600">10s</span>
                <span className="text-purple-600">{formData.duration}s</span>
                <span className="text-gray-600">60s</span>
              </div>
            </div>
          </div>

          {/* Negative Prompts */}
          <div>
            <label className="text-gray-900 mb-2 block">
              负面提示词
              <span className="text-gray-500 ml-2">排除不需要的元素</span>
            </label>

            <div className="mb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customNegative}
                  onChange={(e) => setCustomNegative(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomNegative())}
                  placeholder="输入自定义负面提示词"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={addCustomNegative}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  添加
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <div className="text-gray-700 mb-2">已选择的负面提示词:</div>
              <div className="flex flex-wrap gap-2">
                {formData.negativePrompts.map((prompt) => (
                  <span
                    key={prompt}
                    className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full"
                  >
                    {prompt}
                    <button
                      type="button"
                      onClick={() => removeNegativePrompt(prompt)}
                      className="hover:text-red-900"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-xl p-4">
              <div className="text-gray-700 mb-3">常用预设 (点击添加):</div>
              <div className="flex flex-wrap gap-2">
                {presetNegativePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => toggleNegativePrompt(prompt)}
                    className={`px-3 py-1 rounded-full transition-colors ${
                      formData.negativePrompts.includes(prompt)
                        ? 'bg-red-100 text-red-700 border border-red-300'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quality Tags Info */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4">
            <h4 className="text-green-900 mb-2">✅ 质量标签 (自动应用)</h4>
            <div className="flex flex-wrap gap-2">
              {['8k', 'photorealistic', 'commercial videography', 'professional lighting', 'high quality'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
            >
              完成导演参数设置
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
