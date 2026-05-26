import React, { useState } from 'react';
import { ShoppingBag, Bell, Leaf, Heart, Menu, X, CheckCheck, Sparkles, User, FileText } from 'lucide-react';
import { PushNotification } from '../types';

interface HeaderProps {
  activeTab: 'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog';
  setActiveTab: (tab: 'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog') => void;
  cartCount: number;
  favoritesCount: number;
  notifications: PushNotification[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  favoritesCount,
  notifications,
  onMarkRead,
  onClearAll
}) => {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNavClick = (tab: 'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FEFAE0] border-b border-stone-200">
      {/* Promotional Top Bar banner */}
      <div className="bg-[#283618] text-[#FEFAE0] py-1.5 px-4 text-center text-xs font-semibold tracking-wider flex items-center justify-center gap-2">
        <Sparkles size={12} className="animate-spin text-[#DDA15E]" />
        <span>FLASH SALE: Use promo code <code className="bg-[#606C38]/50 px-1.5 py-0.5 rounded text-white font-mono">VEGAN20</code> for 20% off all Moringa Capsules!</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo and Title */}
          <button 
            onClick={() => handleNavClick('shop')} 
            className="flex items-center gap-2 text-[#606C38] transition-transform hover:scale-102 cursor-pointer pb-1"
            id="brand-logo-trigger"
          >
            <div className="p-2 bg-[#606C38] rounded-full text-white">
              <Leaf size={24} className="fill-current" />
            </div>
            <div className="text-left">
              <span className="font-serif text-xl sm:text-2xl font-black tracking-tight block leading-none text-stone-900 lowercase">
                herbal<span className="text-[#606C38]">lyf</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest font-bold text-stone-500 block mt-0.5">
                Multivitamin & Superfood Store
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('shop')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'shop' 
                ? 'text-[#606C38] border-b-2 border-[#606C38] pb-1' 
                : 'text-stone-600 hover:text-[#606C38] pb-1'
              }`}
            >
              Our Shop
            </button>
            <button
              onClick={() => handleNavClick('blog')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'blog' 
                ? 'text-[#606C38] border-b-2 border-[#606C38] pb-1' 
                : 'text-stone-600 hover:text-[#606C38] pb-1'
              }`}
            >
              Health Insights
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                activeTab === 'contact' 
                ? 'text-[#606C38] border-b-2 border-[#606C38] pb-1' 
                : 'text-stone-600 hover:text-[#606C38] pb-1'
              }`}
            >
              Contact Specialist
            </button>
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-4">
            
            {/* Favorites Count widget */}
            <button 
              onClick={() => handleNavClick('profile')}
              className="text-stone-600 hover:text-rose-600 p-2 rounded-full hover:bg-stone-100 transition-colors relative cursor-pointer"
              title="Saved Preferences"
            >
              <Heart size={20} className={favoritesCount > 0 ? "fill-rose-500 text-rose-500" : ""} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Notifications Center inside header */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="text-stone-600 hover:text-[#606C38] p-2 rounded-full hover:bg-stone-100 transition-colors relative cursor-pointer"
                title="Notifications"
                id="btn-bell-notif"
              >
                <Bell size={20} className={unreadCount > 0 ? "animate-swing" : ""} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification dropdown */}
              {showNotifDropdown && (
                <div 
                  className="absolute right-0 mt-3 w-80 bg-[#FEFAE0] rounded-xl shadow-2xl border border-stone-200 py-2 z-50 animate-in fade-in duration-150"
                  id="notifications-window"
                >
                  <div className="flex justify-between items-center px-4 py-2 border-b border-stone-200">
                    <span className="text-xs font-bold text-stone-700">Push Updates</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={onClearAll}
                        className="text-[10px] font-semibold text-[#606C38] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCheck size={11} /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto" id="notif-items-holder">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-stone-500 italic">
                        No recent updates. Turn on system events to stay aligned!
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div 
                          key={notif.id} 
                          onClick={() => {
                            onMarkRead(notif.id);
                            if (notif.type === 'order') setActiveTab('profile');
                            if (notif.type === 'blog') setActiveTab('blog');
                            setShowNotifDropdown(false);
                          }}
                          className={`p-3 border-b border-stone-100 text-left transition-colors cursor-pointer hover:bg-[#F4F1DE]/50 ${
                            !notif.read ? 'bg-orange-50/50 font-medium' : ''
                          }`}
                        >
                          <div className="flex justify-between items-start gap-1">
                            <span className="text-xs text-stone-900 leading-tight block">{notif.title}</span>
                            <span className="text-[8px] text-stone-400 shrink-0">{notif.date}</span>
                          </div>
                          <p className="text-[11px] text-stone-500 mt-1 leading-snug">{notif.message}</p>
                          <div className="mt-1 flex gap-1">
                            <span className={`text-[8px] uppercase font-bold px-1.5 py-0.2 rounded-full ${
                              notif.type === 'order' ? 'bg-indigo-100 text-indigo-700' :
                              notif.type === 'promo' ? 'bg-amber-100 text-amber-700' :
                              notif.type === 'blog' ? 'bg-emerald-100 text-emerald-700' :
                              'bg-stone-200 text-stone-600'
                            }`}>
                              {notif.type}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile dashboard toggle card */}
            <button
              onClick={() => handleNavClick('profile')}
              className={`text-stone-600 hover:text-[#606C38] p-2 rounded-full hover:bg-stone-100 transition-colors cursor-pointer ${
                activeTab === 'profile' ? 'bg-[#606C38]/10 text-[#606C38]' : ''
              }`}
              title="Dashboard"
              id="btn-profile-tab"
            >
              <User size={20} />
            </button>

            {/* Cart shortcut indicator */}
            <button
              onClick={() => handleNavClick('shop')} // Shoppers stay on shop and drawer displays cart
              className="bg-[#606C38] hover:bg-[#283618] text-white px-4 py-2 rounded-full flex items-center gap-2 text-xs sm:text-sm font-semibold shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer relative"
              id="shopping-bag-total-widget"
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">Bag</span>
              <span className="bg-white text-[#606C38] font-bold text-xs rounded-full w-5 h-5 flex items-center justify-center ml-0.5">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-stone-800 p-2 hover:bg-stone-100 rounded-lg cursor-pointer"
              id="btn-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FEFAE0] border-t border-stone-200 py-3 px-4 space-y-2 animate-in slide-in-from-top duration-150">
          <button
            onClick={() => handleNavClick('shop')}
            className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold ${
              activeTab === 'shop' ? 'bg-[#606C38]/10 text-[#606C38]' : 'text-stone-700 hover:bg-stone-50'
            }`}
          >
            Our Shop
          </button>
          <button
            onClick={() => handleNavClick('blog')}
            className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold ${
              activeTab === 'blog' ? 'bg-[#606C38]/10 text-[#606C38]' : 'text-stone-700 hover:bg-stone-50'
            }`}
          >
            Health Insights
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left py-2 px-3 rounded-lg text-sm font-semibold ${
              activeTab === 'contact' ? 'bg-[#606C38]/10 text-[#606C38]' : 'text-stone-700 hover:bg-stone-50'
            }`}
          >
            Contact Specialist
          </button>
        </div>
      )}
    </header>
  );
};
