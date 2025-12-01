import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, CheckCircle, Loader } from 'lucide-react';
import type { VideoData } from './VideoCreationWorkflow';
import type { User } from '../App';

type Step5Props = {
  videoData: VideoData;
  user: User;
  setUser: (user: User) => void;
  onNext: () => void;
  onPrev: () => void;
};

const GENERATION_COST = 30; // Credits per video

type GenerationStage = {
  id: string;
  label: string;
  status: 'pending' | 'processing' | 'complete';
};

export default function Step5Generate({ videoData, user, setUser, onNext, onPrev }: Step5Props) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [stages, setStages] = useState<GenerationStage[]>([
    { id: 'prompt', label: '生成 Prompt 工程指令', status: 'pending' },
    { id: 'actor', label: '渲染虚拟演员形象', status: 'pending' },
    { id: 'scenes', label: '生成分镜场景', status: 'pending' },
    { id: 'sora', label: '调用 Sora 2 引擎', status: 'pending' },
    { id: 'audio', label: '合成配音与字幕', status: 'pending' },
    { id: 'final', label: '渲染最终视频', status: 'pending' },
  ]);

  const canGenerate = user.credits >= GENERATION_COST;

  useEffect(() => {
    if (isGenerating && currentStageIndex < stages.length) {
      const timer = setTimeout(() => {
        setStages((prev) =>
          prev.map((stage, index) => {
            if (index === currentStageIndex) {
              return { ...stage, status: 'complete' };
            } else if (index === currentStageIndex + 1) {
              return { ...stage, status: 'processing' };
            }
            return stage;
          })
        );
        setCurrentStageIndex((prev) => prev + 1);
      }, 2000);

      return () => clearTimeout(timer);
    } else if (isGenerating && currentStageIndex >= stages.length) {
      // Generation complete
      setTimeout(() => {
        setIsGenerating(false);
        onNext();
      }, 1000);
    }
  }, [isGenerating, currentStageIndex, stages.length, onNext]);

  const handleStartGeneration = () => {
    if (!canGenerate) {
      alert('Credits 不足！请充值后继续。');
      return;
    }

    // Deduct credits
    setUser({ ...user, credits: user.credits - GENERATION_COST });

    // Start generation
    setIsGenerating(true);
    setCurrentStageIndex(0);
    setStages((prev) =>
      prev.map((stage, index) =>
        index === 0 ? { ...stage, status: 'processing' } : stage
      )
    );
  };

  const totalDuration = videoData.script.reduce((sum, shot) => sum + shot.duration, 0);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Step 5: AI 生成视频</h2>
          <p className="text-gray-600">使用 Sora 2 引擎生成您的专业营销视频</p>
        </div>

        {!isGenerating ? (
          <>
            {/* Generation Summary */}
            <div className="space-y-6 mb-8">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
                <h3 className="text-gray-900 mb-4">🎬 生成预览</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-gray-600 mb-1">产品名称</div>
                    <div className="text-gray-900">{videoData.productInfo?.name}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">目标市场</div>
                    <div className="text-gray-900">{videoData.productInfo?.targetMarket}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">视频风格</div>
                    <div className="text-gray-900 capitalize">
                      {videoData.directorParams?.videoStyle}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">语言</div>
                    <div className="text-gray-900">{videoData.directorParams?.language}</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">分镜数量</div>
                    <div className="text-gray-900">{videoData.script.length} 镜</div>
                  </div>
                  <div>
                    <div className="text-gray-600 mb-1">总时长</div>
                    <div className="text-gray-900">{totalDuration} 秒</div>
                  </div>
                </div>
              </div>

              {/* Cost Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-blue-900 mb-2">💰 生成费用</h3>
                    <p className="text-blue-700">
                      本次视频生成将消耗 <strong>{GENERATION_COST} Credits</strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-blue-600">当前余额</div>
                    <div className="text-blue-900">
                      {user.credits} Credits
                    </div>
                  </div>
                </div>

                {!canGenerate && (
                  <div className="bg-red-100 border border-red-300 rounded-lg p-3 text-red-700">
                    ⚠️ Credits 不足，请先充值
                  </div>
                )}
              </div>

              {/* AI Engine Info */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-200 rounded-xl p-6">
                <h3 className="text-indigo-900 mb-3 flex items-center gap-2">
                  <Zap className="text-indigo-600" size={20} />
                  AI 引擎配置
                </h3>
                <div className="space-y-2 text-indigo-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>模型: Sora 2</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>模式: Image-to-Video</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>质量: 8K Photorealistic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-green-500" />
                    <span>优先级: {user.tier === 'pro' ? '高优先级队列' : '标准队列'}</span>
                  </div>
                </div>
              </div>

              {/* Prompt Preview */}
              <div className="border border-gray-200 rounded-xl p-6">
                <h3 className="text-gray-900 mb-3">📝 演员 DNA Prompt</h3>
                <div className="bg-gray-50 rounded-lg p-4 text-gray-700 max-h-32 overflow-y-auto">
                  {videoData.actorInfo?.prompt || '未生成 Prompt'}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end">
              <button
                onClick={handleStartGeneration}
                disabled={!canGenerate}
                className={`flex items-center gap-3 px-8 py-3 rounded-lg transition-all ${
                  canGenerate
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Sparkles size={20} />
                开始生成视频
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Generation Progress */}
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
                  <Sparkles className="text-white animate-pulse" size={40} />
                </div>
                <h3 className="text-gray-900 mb-2">AI 正在生成您的视频...</h3>
                <p className="text-gray-600">这可能需要几分钟时间，请耐心等待</p>
              </div>

              {/* Stage Progress */}
              <div className="space-y-4">
                {stages.map((stage, index) => (
                  <div
                    key={stage.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                      stage.status === 'complete'
                        ? 'border-green-500 bg-green-50'
                        : stage.status === 'processing'
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        stage.status === 'complete'
                          ? 'bg-green-500'
                          : stage.status === 'processing'
                          ? 'bg-purple-600'
                          : 'bg-gray-300'
                      }`}
                    >
                      {stage.status === 'complete' ? (
                        <CheckCircle className="text-white" size={20} />
                      ) : stage.status === 'processing' ? (
                        <Loader className="text-white animate-spin" size={20} />
                      ) : (
                        <span className="text-white">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div
                        className={`${
                          stage.status === 'complete'
                            ? 'text-green-900'
                            : stage.status === 'processing'
                            ? 'text-purple-900'
                            : 'text-gray-500'
                        }`}
                      >
                        {stage.label}
                      </div>
                    </div>
                    {stage.status === 'processing' && (
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        ></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Estimated Time */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
                <p className="text-yellow-800">
                  ⏱️ 预计剩余时间: {Math.max(0, (stages.length - currentStageIndex) * 2)} 秒
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
