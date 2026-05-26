import React from 'react';
import { X, Award, ShieldCheck, Heart, Sparkles, Sprout, Star } from 'lucide-react';

interface AboutModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#FEFAE0] text-stone-900 rounded-3xl max-w-2xl w-full border border-stone-200 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh] md:max-h-[80vh] animate-in zoom-in-95 duration-200"
        id="about-us-modal"
      >
        {/* Banner Accent */}
        <div className="bg-[#283618] px-6 py-8 text-[#FEFAE0] relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
            <Sprout size={180} className="fill-current text-white" />
          </div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-stone-400 hover:text-[#FEFAE0] hover:bg-stone-800/40 p-2 rounded-full transition-colors cursor-pointer"
            id="close-about-modal"
          >
            <X size={20} />
          </button>
          
          <span className="bg-[#DDA15E] text-[#283618] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1 mb-2">
            <Sparkles size={10} /> Our Botanical Mission
          </span>
          <h3 className="font-serif text-2xl md:text-3xl font-black">
            The Story of <span className="text-[#DDA15E]">herballyf</span>
          </h3>
          <p className="text-xs text-stone-300 max-w-lg mt-2 leading-relaxed">
            Harvesting pure wellness from India's sun-drenched organic fields to deliver standard-setting, highly bioactive superfoods.
          </p>
        </div>

        {/* Scrollable Content wrapper */}
        <div className="p-6 md:p-8 space-y-6 overflow-y-auto font-sans leading-relaxed text-sm text-stone-700">
          
          {/* Paragraph section */}
          <div className="space-y-3">
            <h4 className="font-serif font-black text-stone-900 text-base flex items-center gap-2">
              <Sprout className="text-[#606C38]" size={18} /> Our Sustainable Roots
            </h4>
            <p className="text-xs leading-relaxed text-stone-600">
              Founded in 2024, <strong>herballyf</strong> was established with a singular vision: to unlock the supreme therapeutic benefits of Himalayan and semi-arid farm-fresh <em>Moringa Oleifera</em> leaves. By coordinating directly with smallholder farmers across India, we cut off wasteful intermediaries, ensuring fair-wage trade and complete traceability.
            </p>
          </div>

          {/* Grid of details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1">
            <div className="bg-[#F4F1DE] p-4 rounded-2xl border border-stone-200/60 text-center space-y-1.5 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#606C38]/10 text-[#606C38] flex items-center justify-center mx-auto">
                <Award size={16} />
              </div>
              <h5 className="font-serif font-bold text-xs text-stone-900">India Organic</h5>
              <p className="text-[10px] text-stone-500">100% certified organic cultivation standards.</p>
            </div>

            <div className="bg-[#F4F1DE] p-4 rounded-2xl border border-stone-200/60 text-center space-y-1.5 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#606C38]/10 text-[#606C38] flex items-center justify-center mx-auto">
                <ShieldCheck size={16} />
              </div>
              <h5 className="font-serif font-bold text-xs text-stone-900">Lab Tested</h5>
              <p className="text-[10px] text-stone-500">Rigorous microbiological & purity validations.</p>
            </div>

            <div className="bg-[#F4F1DE] p-4 rounded-2xl border border-stone-200/60 text-center space-y-1.5 shadow-xs">
              <div className="w-8 h-8 rounded-full bg-[#606C38]/10 text-[#606C38] flex items-center justify-center mx-auto">
                <Heart size={16} />
              </div>
              <h5 className="font-serif font-bold text-xs text-stone-900">Zero Additives</h5>
              <p className="text-[10px] text-stone-500">No binders, sugar, or synthetic fillers.</p>
            </div>
          </div>

          {/* Process/How we work */}
          <div className="space-y-3">
            <h4 className="font-serif font-black text-stone-900 text-base flex items-center gap-2">
              <Star className="text-[#606C38] fill-current" size={16} />
              Vedic Cold-Milling Process
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Moringa's sensitive micro-nutrients are easily destroyed by friction and heat. To preserve all 90+ essential nutrients, 46 antioxidants, and complete proteins, our leaves are carefully shaded, dried, and cold-milled at temperatures below 38°C to retain maximum cellular nutrient density.
            </p>
          </div>

          {/* Contact call-out footer style */}
          <div className="bg-[#606C38]/10 rounded-2xl p-4 border border-[#606C38]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h5 className="font-serif font-bold text-stone-900 text-xs">Have clinical questions or doubts?</h5>
              <p className="text-[10px] text-stone-600">Connect with our certified nutritionist team for expert help.</p>
            </div>
            <button 
              onClick={() => {
                onClose();
                // trigger a tab switch outside if needed
                window.location.hash = '#contact';
                const contactBtn = document.getElementById('btn-profile-tab'); // fallback or let tab switch
              }} 
              className="bg-[#606C38] hover:bg-[#283618] text-white font-bold text-[11px] px-4 py-1.5 rounded-full transition-transform duration-100 active:scale-95 whitespace-nowrap cursor-pointer"
            >
              Consult Now
            </button>
          </div>

        </div>

        {/* Accent strip */}
        <div className="py-3.5 px-6 bg-[#F4F1DE] border-t border-stone-200 text-center text-[10px] text-stone-500 font-sans">
          herballyf Apothecary • India organic certification: ORG/SC/2208/001488
        </div>
      </div>
    </div>
  );
};
