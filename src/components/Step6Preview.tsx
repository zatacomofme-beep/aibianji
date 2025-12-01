import React, { useState } from 'react';
import { Download, Share2, RotateCcw, Play, CheckCircle, Star } from 'lucide-react';
import type { VideoData } from './VideoCreationWorkflow';
import { ImageWithFallback } from './figma/ImageWithFallback';

type Step6Props = {
  videoData: VideoData;
  onBack: () => void;
  onPrev: () => void;
};

export default function Step6Preview({ videoData, onBack, onPrev }: Step6Props) {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const handleDownload = () => {
    alert('视频下载功能将在实际应用中实现。在演示环境中，这将触发视频文件的下载。');
  };

  const handleShare = () => {
    alert('分享功能将在实际应用中实现。可以分享到社交媒体或生成分享链接。');
  };

  const handleRegenerate = () => {
    if (confirm('确定要重新生成视频吗？这将消耗额外的 Credits。')) {
      onPrev();
    }
  };

  const submitFeedback = () => {
    if (rating > 0) {
      alert('感谢您的反馈！我们会不断改进 AI 生成质量。');
      setShowFeedback(false);
      setRating(0);
      setFeedback('');
    }
  };

  const totalDuration = videoData.script.reduce((sum, shot) => sum + shot.duration, 0);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <CheckCircle className="text-green-500" size={32} />
            <h2 className="text-gray-900">Step 6: 视频生成完成！</h2>
          </div>
          <p className="text-gray-600">您的视频已成功生成，可以预览、下载或分享</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Preview */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black rounded-xl overflow-hidden aspect-video relative group">
              {/* Mock video player */}
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758611975192-7dad1e4c8cd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwYWR2ZXJ0aXNlbWVudCUyMHZpZGVvfGVufDF8fHx8MTc2NDMwMjQxM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Video Preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                  <Play className="text-purple-600 ml-1" size={32} />
                </button>
              </div>

              {/* Duration badge */}
              <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-1 rounded-full">
                {totalDuration}s
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleDownload}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                <Download size={20} />
                下载视频
              </button>
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-xl hover:bg-blue-700 transition-colors"
              >
                <Share2 size={20} />
                分享
              </button>
              <button
                onClick={handleRegenerate}
                className="flex items-center justify-center gap-2 bg-gray-600 text-white px-6 py-4 rounded-xl hover:bg-gray-700 transition-colors"
              >
                <RotateCcw size={20} />
                重新生成
              </button>
            </div>

            {/* Script Timeline */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-gray-900 mb-4">📋 分镜脚本</h3>
              <div className="space-y-3">
                {videoData.script.map((shot, index) => (
                  <div
                    key={shot.id}
                    className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white flex-shrink-0"
                      style={{
                        backgroundColor: `hsl(${(index * 360) / videoData.script.length}, 70%, 60%)`,
                      }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900 mb-1">{shot.scene}</div>
                      <div className="text-gray-600">{shot.dialogue}</div>
                    </div>
                    <div className="text-gray-500">{shot.duration}s</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Video Info Sidebar */}
          <div className="space-y-6">
            {/* Video Details */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6">
              <h3 className="text-gray-900 mb-4">视频信息</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-gray-600 mb-1">产品名称</div>
                  <div className="text-gray-900">{videoData.productInfo?.name}</div>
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
                  <div className="text-gray-600 mb-1">分辨率</div>
                  <div className="text-gray-900">1080p (Full HD)</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">文件格式</div>
                  <div className="text-gray-900">MP4 (H.264)</div>
                </div>
                <div>
                  <div className="text-gray-600 mb-1">文件大小</div>
                  <div className="text-gray-900">~{Math.ceil(totalDuration * 0.5)} MB</div>
                </div>
              </div>
            </div>

            {/* Quality Metrics */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="text-green-900 mb-4">✅ 质量评估</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-green-700">画质清晰度</span>
                  <span className="text-green-900">98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">演员形象</span>
                  <span className="text-green-900">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">场景一致性</span>
                  <span className="text-green-900">97%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">配音同步</span>
                  <span className="text-green-900">99%</span>
                </div>
              </div>
            </div>

            {/* Feedback Section */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              {!showFeedback ? (
                <button
                  onClick={() => setShowFeedback(true)}
                  className="w-full text-blue-700 hover:text-blue-900 transition-colors"
                >
                  📝 对这个视频评分
                </button>
              ) : (
                <div>
                  <h3 className="text-blue-900 mb-3">给视频评分</h3>
                  <div className="flex gap-2 mb-4 justify-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          size={28}
                          className={
                            star <= rating
                              ? 'text-yellow-500 fill-yellow-500'
                              : 'text-gray-300'
                          }
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="分享您的想法和建议..."
                    rows={3}
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={submitFeedback}
                      disabled={rating === 0}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                    >
                      提交
                    </button>
                    <button
                      onClick={() => setShowFeedback(false)}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                      取消
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Next Steps */}
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
              <h3 className="text-purple-900 mb-3">🚀 下一步</h3>
              <div className="space-y-2 text-purple-700">
                <p>• 将视频上传到您的营销渠道</p>
                <p>• 在社交媒体上分享</p>
                <p>• 创建更多变体进行 A/B 测试</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex justify-end gap-4 mt-8 pt-8 border-t border-gray-200">
          <button
            onClick={() => window.location.reload()}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            创建新视频
          </button>
        </div>
      </div>
    </div>
  );
}
