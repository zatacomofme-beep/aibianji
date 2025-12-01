import React, { useState } from 'react';
import { Upload, X, Globe } from 'lucide-react';
import type { ProductInfo } from './VideoCreationWorkflow';

type Step1Props = {
  data: ProductInfo | null;
  onNext: (data: ProductInfo) => void;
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

export default function Step1ProductInfo({ data, onNext }: Step1Props) {
  const [formData, setFormData] = useState<ProductInfo>(
    data || {
      images: [],
      name: '',
      description: '',
      size: '',
      usage: '',
      sellingPoints: '',
      targetMarket: 'us',
    }
  );

  const [imagePreviews, setImagePreviews] = useState<string[]>(data?.images || []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileArray = Array.from(files).slice(0, 3 - imagePreviews.length);
      const newPreviews = fileArray.map((file) => URL.createObjectURL(file));
      setImagePreviews([...imagePreviews, ...newPreviews]);
      setFormData({ ...formData, images: [...formData.images, ...newPreviews] });
    }
  };

  const removeImage = (index: number) => {
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
    setFormData({ ...formData, images: newPreviews });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const isValid =
    formData.images.length > 0 &&
    formData.name.trim() &&
    formData.description.trim() &&
    formData.sellingPoints.trim();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Step 1: 商品档案</h2>
          <p className="text-gray-600">上传商品图片并填写产品信息，帮助 AI 更好地理解您的产品</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image Upload */}
          <div>
            <label className="block text-gray-900 mb-3">
              商品图片 <span className="text-red-500">*</span>
              <span className="text-gray-500 ml-2">(1-3张)</span>
            </label>
            <div className="grid grid-cols-3 gap-4">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative aspect-square">
                  <img
                    src={preview}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}

              {imagePreviews.length < 3 && (
                <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition-all">
                  <Upload className="text-gray-400 mb-2" size={32} />
                  <span className="text-gray-600">上传图片</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className="block text-gray-900 mb-2">
              产品名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="例如：智能保温杯"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-900 mb-2">
              产品描述 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="详细描述产品的功能、特点和优势..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Size/Weight */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-900 mb-2">尺寸/重量</label>
              <input
                type="text"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                placeholder="例如：500ml, 200g"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-gray-900 mb-2">使用方式</label>
              <input
                type="text"
                value={formData.usage}
                onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
                placeholder="例如：日常携带、户外运动"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Selling Points */}
          <div>
            <label className="block text-gray-900 mb-2">
              核心卖点 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.sellingPoints}
              onChange={(e) => setFormData({ ...formData, sellingPoints: e.target.value })}
              placeholder="列出3-5个核心卖点，每行一个：&#10;- 24小时恒温保温技术&#10;- 食品级不锈钢材质&#10;- 智能温度显示..."
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {/* Target Market */}
          <div>
            <label className="block text-gray-900 mb-2 flex items-center gap-2">
              <Globe size={20} />
              目标市场 <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.targetMarket}
              onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            >
              {targetMarkets.map((market) => (
                <option key={market.value} value={market.value}>
                  {market.label} - {market.culture}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-6">
            <button
              type="submit"
              disabled={!isValid}
              className={`px-8 py-3 rounded-lg transition-all ${
                isValid
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              完成商品档案
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
