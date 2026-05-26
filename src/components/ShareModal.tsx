import React, { useState } from 'react';
import { X, Check, Copy, Twitter, Facebook, MessageCircle, Send } from 'lucide-react';
import { Product } from '../types';

interface ShareModalProps {
  product: Product | null;
  onClose: () => void;
  onAddNotification: (title: string, message: string, type: 'promo' | 'order' | 'blog' | 'system') => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ product, onClose, onAddNotification }) => {
  const [copied, setCopied] = useState(false);
  const [shareCount, setShareCount] = useState(Math.floor(Math.random() * 45) + 12);
  const [sharedPlatforms, setSharedPlatforms] = useState<string[]>([]);

  if (!product) return null;

  const shareUrl = `${window.location.origin}/products/${product.id}`;
  const shareText = `Check out this amazing ${product.name} from herballyf! Fully organic & nutrient dense. 🌱`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onAddNotification('Link Copied!', `Link for ${product.name} has been copied to clipboard.`, 'system');
  };

  const handleSharePlatform = (platform: string) => {
    if (sharedPlatforms.includes(platform)) return;
    setSharedPlatforms([...sharedPlatforms, platform]);
    setShareCount(prev => prev + 1);
    onAddNotification(
      'Product Shared!',
      `You shared "${product.name}" successfully on ${platform}. Earned 10 reward points!`,
      'promo'
    );
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-[#FEFAE0] rounded-2xl max-w-md w-full border border-stone-200 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200" id="share-modal-container">
        {/* Header */}
        <div className="bg-[#606C38] text-white p-4 flex justify-between items-center">
          <h3 className="text-lg font-serif tracking-wide font-semibold">Share Wellness</h3>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            id="btn-close-share"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex gap-4 items-center mb-6 bg-white p-3 rounded-xl border border-stone-200">
            <img 
              src={product.image} 
              alt={product.name} 
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-cover rounded-lg border border-stone-100" 
            />
            <div>
              <span className="text-xs bg-[#DDA15E]/20 text-[#bc6c25] px-2 py-0.5 rounded-full font-medium">
                {product.category}
              </span>
              <h4 className="font-serif font-bold text-stone-800 text-sm mt-0.5">{product.name}</h4>
              <p className="text-xs text-stone-500 mt-0.5">₹{product.price}</p>
            </div>
          </div>

          <p className="text-xs text-stone-600 mb-4 font-medium">
            Spread organic knowledge with your community and help others discover the science-backed power of Moringa.
          </p>

          {/* Social Icons Layout */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            <button
              onClick={() => handleSharePlatform('Twitter')}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                sharedPlatforms.includes('Twitter') 
                ? 'bg-sky-50 text-sky-600 border border-sky-100' 
                : 'bg-white hover:bg-stone-50 text-stone-700 hover:text-sky-500 border border-stone-200'
              }`}
            >
              <Twitter size={20} />
              <span className="text-[10px] font-medium">Twitter</span>
            </button>
            <button
              onClick={() => handleSharePlatform('Facebook')}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                sharedPlatforms.includes('Facebook') 
                ? 'bg-blue-50 text-blue-600 border border-blue-100' 
                : 'bg-white hover:bg-stone-50 text-stone-700 hover:text-blue-600 border border-stone-200'
              }`}
            >
              <Facebook size={20} />
              <span className="text-[10px] font-medium">Facebook</span>
            </button>
            <button
              onClick={() => handleSharePlatform('WhatsApp')}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                sharedPlatforms.includes('WhatsApp') 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                : 'bg-white hover:bg-stone-50 text-stone-700 hover:text-emerald-600 border border-stone-200'
              }`}
            >
              <MessageCircle size={20} />
              <span className="text-[10px] font-medium">WhatsApp</span>
            </button>
            <button
              onClick={() => handleSharePlatform('Telegram')}
              className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                sharedPlatforms.includes('Telegram') 
                ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' 
                : 'bg-white hover:bg-stone-50 text-stone-700 hover:text-indigo-600 border border-stone-200'
              }`}
            >
              <Send size={20} />
              <span className="text-[10px] font-medium">Telegram</span>
            </button>
          </div>

          {/* Share stats */}
          <div className="text-center py-2 px-3 bg-stone-100 rounded-lg text-xs text-stone-600 mb-6 flex justify-between items-center">
            <span>Community Shares Count</span>
            <span className="font-serif font-bold text-[#606C38] text-sm animate-pulse">{shareCount} times</span>
          </div>

          {/* Copy Link Input Section */}
          <div className="flex gap-2">
            <input 
              type="text" 
              readOnly 
              value={shareUrl} 
              className="flex-1 text-xs select-all text-stone-500 bg-white border border-stone-200 rounded-lg px-3 py-2 outline-none" 
            />
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 bg-[#606C38] hover:bg-[#283618] text-white px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95"
              id="btn-copy-link"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
