import React, { useState } from 'react';
import { Star, MessageSquareCode, PlusCircle } from 'lucide-react';
import { Product, Review } from '../types';

interface ReviewListProps {
  product: Product;
  onAddReview: (productId: string, rating: number, text: string, username: string) => void;
}

export const ReviewList: React.FC<ReviewListProps> = ({ product, onAddReview }) => {
  const [username, setUsername] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [showAddReview, setShowAddReview] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !text.trim()) return;

    onAddReview(product.id, rating, text, username);
    setSuccessMessage('Thank you! Your verified review helps the herbal community grow.');
    setUsername('');
    setRating(5);
    setText('');
    setTimeout(() => {
      setSuccessMessage('');
      setShowAddReview(false);
    }, 3000);
  };

  return (
    <div className="mt-8 border-t border-stone-200 pt-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h4 className="font-serif font-bold text-lg text-stone-800 flex items-center gap-2">
            <MessageSquareCode className="text-[#606C38]" size={20} />
            Customer Reviews ({product.reviews.length})
          </h4>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  size={14} 
                  fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} 
                  className={i < Math.ceil(product.rating) ? 'text-amber-500' : 'text-stone-300'}
                />
              ))}
            </div>
            <span className="text-xs text-stone-500">
              {product.rating.toFixed(1)} out of 5 stars average
            </span>
          </div>
        </div>
        
        <button
          onClick={() => setShowAddReview(!showAddReview)}
          className="flex items-center gap-1.5 text-xs text-[#606C38] hover:text-[#283618] border border-[#606C38] px-3.5 py-1.5 rounded-full font-semibold transition-all active:scale-95 bg-white"
          id="btn-toggle-add-review"
        >
          <PlusCircle size={14} />
          {showAddReview ? 'Cancel Review' : 'Write a Review'}
        </button>
      </div>

      {/* Add Review Form */}
      {showAddReview && (
        <form onSubmit={handleSubmit} className="bg-[#FEFAE0] rounded-xl p-4 border border-stone-200 mb-6 animate-in slide-in-from-top-4 duration-200">
          <h5 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-3">Share Your Experience</h5>
          {successMessage ? (
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-medium border border-emerald-100">
              {successMessage}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. Rachel Green"
                    className="w-full text-xs bg-white border border-stone-200 rounded-md p-2 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Product Rating</label>
                  <div className="flex gap-1 py-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-amber-500 focus:outline-none hover:scale-110 transition-transform"
                      >
                        <Star 
                          size={18} 
                          fill={star <= rating ? 'currentColor' : 'none'} 
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Detail Review</label>
                <textarea
                  required
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="How did this affect your energy, sleep, or digestion? Be specific!"
                  className="w-full text-xs bg-white border border-stone-200 rounded-md p-2 outline-none"
                />
              </div>

              <div className="text-right">
                <button
                  type="submit"
                  className="bg-[#606C38] hover:bg-[#283618] text-white text-xs px-4 py-1.5 rounded-md font-semibold transition-all active:scale-95"
                >
                  Submit Review
                </button>
              </div>
            </div>
          )}
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {product.reviews.length === 0 ? (
          <p className="text-xs text-stone-500 italic py-4">No reviews yet. Be the first to share your herbal wellness experience!</p>
        ) : (
          product.reviews.map((rev) => (
            <div key={rev.id} className="bg-stone-50/75 border border-stone-100 p-3.5 rounded-xl">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-semibold text-xs text-stone-800">{rev.username}</span>
                  <div className="flex text-amber-500 gap-0.5 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={10} 
                        fill={i < rev.rating ? 'currentColor' : 'none'}
                        className="text-amber-500"
                      />
                    ))}
                  </div>
                </div>
                <span className="text-[10px] text-stone-400">{rev.date}</span>
              </div>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">{rev.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
