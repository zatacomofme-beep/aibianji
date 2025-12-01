import React, { useState } from 'react';
import { Video, CreditCard, User, LogOut, Coins, Play, CheckCircle } from 'lucide-react';
import type { User as UserType } from '../App';

type DashboardProps = {
  user: UserType;
  setUser: (user: UserType) => void;
  onStartWorkflow: () => void;
  onLogout: () => void;
};

const pricingTiers = [
  {
    name: '体验版',
    price: 99,
    credits: 100,
    features: [
      '100 Credits',
      '标准画质 (720p)',
      '基础模板',
      '邮件支持',
      '单个项目',
    ],
  },
  {
    name: '专业版',
    price: 299,
    credits: 500,
    features: [
      '500 Credits',
      '高清画质 (1080p)',
      '全部模板',
      '优先队列',
      '无限项目',
      '7x24 客服',
    ],
    recommended: true,
  },
  {
    name: '企业版',
    price: 1099,
    credits: 2500,
    features: [
      '2500 Credits',
      '超高清 (4K)',
      '定制模板',
      'API 接入',
      '专属客户经理',
      '团队协作',
      'SLA 保障',
    ],
  },
];

export default function Dashboard({ user, setUser, onStartWorkflow, onLogout }: DashboardProps) {
  const [showPricing, setShowPricing] = useState(false);

  const handlePurchase = (tier: typeof pricingTiers[0]) => {
    // Mock purchase - in real app, would integrate with payment gateway
    const newUser = {
      ...user,
      credits: user.credits + tier.credits,
      tier: tier.name === '企业版' ? 'enterprise' as const : tier.name === '专业版' ? 'pro' as const : 'free' as const,
    };
    setUser(newUser);
    setShowPricing(false);
    alert(`购买成功！已充值 ${tier.credits} Credits`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <Video className="text-white" size={24} />
              </div>
              <h1 className="text-gray-900">电商AI视频导演</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-lg">
                <Coins className="text-purple-600" size={20} />
                <span className="text-purple-900">{user.credits} Credits</span>
              </div>

              <button
                onClick={() => setShowPricing(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                <CreditCard size={20} />
                充值
              </button>

              <div className="flex items-center gap-2 text-gray-700">
                <User size={20} />
                <span>{user.email}</span>
              </div>

              <button
                onClick={onLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl p-12 text-white mb-12">
          <div className="max-w-2xl">
            <h2 className="text-white mb-4">欢迎回来！</h2>
            <p className="text-purple-100 mb-8">
              使用 AI 驱动的视频导演，快速创建专业的电商营销视频。
              从商品信息到成品视频，只需 6 个简单步骤。
            </p>
            <button
              onClick={onStartWorkflow}
              className="flex items-center gap-3 bg-white text-purple-600 px-8 py-4 rounded-xl hover:bg-purple-50 transition-all shadow-lg"
            >
              <Play size={24} />
              <span className="font-semibold">开始创作视频</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">可用 Credits</span>
              <Coins className="text-purple-600" size={24} />
            </div>
            <div className="text-gray-900">{user.credits}</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">账户等级</span>
              <User className="text-pink-600" size={24} />
            </div>
            <div className="text-gray-900 capitalize">{user.tier === 'free' ? '免费版' : user.tier === 'pro' ? '专业版' : '企业版'}</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">已生成视频</span>
              <Video className="text-orange-600" size={24} />
            </div>
            <div className="text-gray-900">0</div>
          </div>
        </div>

        {/* Features Overview */}
        <div className="bg-white rounded-xl p-8 border border-gray-200">
          <h3 className="text-gray-900 mb-6">核心功能</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600">1</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">商品档案</h4>
                <p className="text-gray-600">上传商品图片，填写产品信息和卖点</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-pink-600">2</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">虚拟演员</h4>
                <p className="text-gray-600">AI 生成符合品牌形象的虚拟演员</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600">3</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">导演参数</h4>
                <p className="text-gray-600">设置视频风格、语言和时长</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600">4</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">智能分镜</h4>
                <p className="text-gray-600">AI 自动生成专业的分镜脚本</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-green-600">5</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">AI 生成</h4>
                <p className="text-gray-600">基于 Sora 2 技术生成视频</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-indigo-600">6</span>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">预览下载</h4>
                <p className="text-gray-600">预览视频效果并下载成品</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Pricing Modal */}
      {showPricing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-gray-900 mb-2">选择套餐</h2>
                <p className="text-gray-600">根据您的需求选择合适的套餐</p>
              </div>
              <button
                onClick={() => setShowPricing(false)}
                className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pricingTiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`relative rounded-xl p-6 border-2 ${
                    tier.recommended
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  {tier.recommended && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full">
                      推荐
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-gray-900 mb-2">{tier.name}</h3>
                    <div className="mb-2">
                      <span className="text-gray-900">¥{tier.price}</span>
                    </div>
                    <p className="text-gray-600">{tier.credits} Credits</p>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle
                          className="text-green-500 flex-shrink-0 mt-0.5"
                          size={18}
                        />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePurchase(tier)}
                    className={`w-full py-3 rounded-lg transition-all ${
                      tier.recommended
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    立即购买
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <h4 className="text-gray-900 mb-3">支付方式</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200">
                  <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white">
                    支
                  </div>
                  <span className="text-gray-700">支付宝</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200">
                  <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white">
                    微
                  </div>
                  <span className="text-gray-700">微信支付</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
