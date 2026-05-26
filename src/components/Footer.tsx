import React, { useState } from 'react';
import { Leaf, Mail, Send, CheckCircle2, Heart, Award, ShieldAlert, Sparkles } from 'lucide-react';

interface FooterProps {
  onAddNotification: (title: string, message: string, type: 'promo' | 'order' | 'blog' | 'system') => void;
  setActiveTab?: (tab: 'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog') => void;
  onOpenAbout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onAddNotification, setActiveTab, onOpenAbout }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribed(true);
    onAddNotification(
      'Newsletter Subscription Active!',
      `Thank you for joining. 15% promo code has been sent to ${email}!`,
      'promo'
    );
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#283618] text-[#FEFAE0] border-t border-stone-800 pt-16 pb-8" id="apothecary-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
        
        {/* About Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white pb-1">
            <div className="p-1.5 bg-[#606C38] rounded-full">
              <Leaf size={18} className="fill-current text-[#FEFAE0]" />
            </div>
            <span className="font-serif text-lg font-black tracking-wide lowercase">
              herbal<span className="text-[#DDA15E]">lyf</span>
            </span>
          </div>
          <p className="text-xs text-stone-300 leading-relaxed font-sans font-medium">
            Dedicated entirely to botanical purification and premium bioavailable superfoods. Harvesting 100% India Organic & FSSAI Certified Moringa Oleifera leaves, capsules, and custom Ayurvedic tea blends.
          </p>
          <div className="flex gap-3 text-xs pt-2">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold" title="Certified Vegan">
              <Award size={14} /> Vegan Certified
            </span>
            <span className="text-stone-500">•</span>
            <span className="flex items-center gap-1 text-amber-300 font-semibold" title="Non-GMO Project">
              <Sparkles size={14} /> Non-GMO Organic
            </span>
          </div>
        </div>

        {/* Brand Focus - Powder, Capsules, Leaves */}
        <div className="space-y-4 text-left">
          <h4 className="font-serif font-bold text-sm tracking-widest text-[#DDA15E] uppercase font-bold">Core Offerings</h4>
          <ul className="space-y-2 text-xs text-stone-300">
            <li>
              <span className="font-semibold block text-stone-100 font-sans">Pure Leaf Powders</span>
              <span className="text-[11px] text-stone-400 block font-sans">Cold-milled organic Moringa leaves for maximum cellular nutrient load.</span>
            </li>
            <li>
              <span className="font-semibold block text-stone-100 font-sans">Cellular Active Capsules</span>
              <span className="text-[11px] text-stone-400 block font-sans">Vegan caps infused with ginger or Vedic turmeric piperine.</span>
            </li>
            <li>
              <span className="font-semibold block text-stone-100 font-sans">Artisan Tea Leaves</span>
              <span className="text-[11px] text-stone-400 block font-sans">Freshly-cut dried tea strands with mint or citrus infusion.</span>
            </li>
          </ul>
        </div>

        {/* Quick Navigation Links */}
        <div className="space-y-4 text-left" id="footer-quick-navigation">
          <h4 className="font-serif font-bold text-sm tracking-widest text-[#DDA15E] uppercase font-bold">Quick Links</h4>
          <ul className="space-y-2.5 text-xs text-stone-300 font-sans">
            <li>
              <button 
                onClick={() => {
                  setActiveTab?.('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer text-left block w-full focus:outline-hidden font-medium"
              >
                Our Apothecary Shop
              </button>
            </li>
            <li>
              <button 
                onClick={() => {
                  setActiveTab?.('blog');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer text-left block w-full focus:outline-hidden font-bold text-[#DDA15E]"
              >
                Health Insights (Blogs)
              </button>
            </li>
            <li>
              <button 
                onClick={() => {
                  onOpenAbout?.();
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer text-left block w-full focus:outline-hidden font-bold text-[#DDA15E]"
              >
                About Us (Our Story)
              </button>
            </li>
            <li>
              <button 
                onClick={() => {
                  setActiveTab?.('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer text-left block w-full focus:outline-hidden font-bold text-[#DDA15E]"
              >
                Contact Us (Specialist)
              </button>
            </li>
            <li>
              <button 
                onClick={() => {
                  setActiveTab?.('profile');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-amber-300 transition-colors cursor-pointer text-left block w-full focus:outline-hidden font-medium"
              >
                My Account Dashboard
              </button>
            </li>
          </ul>
        </div>

        {/* Social Media Integration */}
        <div className="space-y-4 text-left">
          <h4 className="font-serif font-bold text-sm tracking-widest text-[#DDA15E] uppercase font-sans font-bold">Connect & Share</h4>
          <p className="text-xs text-stone-300 leading-relaxed font-sans font-medium">
            Join our botanical group. Share your wellness transformation on socials with tag <code className="bg-[#606C38]/40 px-1 py-0.5 rounded text-[11px] text-[#FEFAE0]">#herballyf</code>!
          </p>
          <div className="flex gap-2.5 pt-1.5 flex-wrap">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="bg-[#606C38] hover:bg-[#FEFAE0] hover:text-[#283618] text-white p-2 rounded-full transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="bg-[#606C38] hover:bg-[#FEFAE0] hover:text-[#283618] text-white p-2 rounded-full transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/herballyf_?igsh=MXR1Nnk2ajJ2cHl1aw==" target="_blank" rel="noreferrer" className="bg-[#606C38] hover:bg-[#FEFAE0] hover:text-[#283618] text-white p-2 rounded-full transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="bg-[#606C38] hover:bg-[#FEFAE0] hover:text-[#283618] text-white p-2 rounded-full transition-all duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.204 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.162 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="space-y-4 text-left">
          <h4 className="font-serif font-bold text-sm tracking-widest text-[#DDA15E] uppercase flex items-center gap-1.5 font-bold">
            <Mail size={16} /> Weekly Harvest
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed font-sans font-medium">
            Subscribe to receive laboratory ingredient research, home recipes, and special promo codes (starting with 15% off).
          </p>
          {subscribed ? (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/40 p-3 rounded-lg border border-emerald-900 animate-in zoom-in-95 duration-100">
              <CheckCircle2 size={16} />
              <span>Awesome! Verification email sent.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="bg-stone-900 border border-stone-800 text-stone-200 text-xs px-3 py-2 rounded-lg outline-none focus:border-[#DDA15E] transition-colors flex-1"
              />
              <button
                type="submit"
                className="bg-[#606C38] hover:bg-[#FEFAE0] hover:text-[#283618] text-white p-2 rounded-lg transition-transform duration-100 active:scale-95 cursor-pointer font-sans"
                id="footer-submit-mail"
              >
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Disclaimers & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800/60 text-center text-[10px] text-stone-400 space-y-3">
        <p className="flex items-center justify-center gap-1.5 italic font-medium">
          <ShieldAlert size={12} className="text-[#DDA15E]" />
          *Statements on this website have not been evaluated by FSSAI or the Ministry of AYUSH. Products are not intended to diagnose, treat, prevent or cure any condition.
        </p>
        <p className="font-sans font-medium">
          &copy; 2026 herballyf Apothecary. Made with <Heart size={10} className="inline fill-rose-600 text-rose-600" /> for supreme cellular rejuvenation. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
