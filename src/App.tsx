import { useState, useEffect, FormEvent } from 'react';
import { 
  Search, Star, ThumbsUp, Eye, Calendar, Clock, 
  ChevronRight, Filter, ShoppingBag, Plus, Minus, Hash,
  Heart, Share2, ClipboardList, ShieldCheck, Mail, Phone, 
  MapPin, CreditCard, Sparkles, CheckCircle2, Truck, HelpCircle,
  TrendingUp, Play, UploadCloud, Video, Trash2, ArrowLeft, ArrowUpRight,
  Bell, Leaf
} from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ShareModal } from './components/ShareModal';
import { ReviewList } from './components/ReviewList';
import { AboutModal } from './components/AboutModal';
import { INITIAL_PRODUCTS, INITIAL_BLOGS, INGREDIENT_BENEFITS } from './data';
import { Product, BlogPost, CartItem, Order, PushNotification, ContactInquiry, UserProfile } from './types';

export default function App({ initialTab = 'shop' }: { initialTab?: 'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog' }) {
  // App-wide state with localStorage persistence
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_products');
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as Product[];
          return parsed.map((p) => {
            if (p.image && p.image.includes('photo-1584308666744-24d5c474f2ae')) {
              return {
                ...p,
                image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop',
              };
            }
            return p;
          });
        } catch {
          return INITIAL_PRODUCTS;
        }
      }
      return INITIAL_PRODUCTS;
    }
    return INITIAL_PRODUCTS;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_blogs');
      return saved ? JSON.parse(saved) : INITIAL_BLOGS;
    }
    return INITIAL_BLOGS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_cart');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_favorites');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_orders');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [notifications, setNotifications] = useState<PushNotification[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_notifications');
      if (saved) return JSON.parse(saved);
    }
    // Default initial mock notification
    return [
      {
        id: 'notif-welcome',
        title: 'Welcome to herballyf Apothecary! 🌱',
        message: 'Explore our nature-derived superfood repository. Use code VEGAN20 for a 20% discount on capsule formats during checkout.',
        type: 'promo',
        date: 'Today',
        read: false
      }
    ];
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_inquiries');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_user_profile');
      if (saved) return JSON.parse(saved);
    }
    return {
      fullName: 'Sienna Vance',
      email: 'sienna.vance@herbalwellness.com',
      phone: '+1 (555) 349-8821',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      savedPreferences: {
        newsletter: true,
        smsAlerts: false,
        primaryIngredientInterest: 'Moringa Oleifera'
      }
    };
  });

  // Navigation and Modal Overlays Routing
  const [activeTab, setActiveTab] = useState<'shop' | 'blog' | 'profile' | 'contact' | 'admin-blog'>(initialTab);
  
  // Admin Authentication
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminLoginEmail, setAdminLoginEmail] = useState('');
  const [adminLoginPassword, setAdminLoginPassword] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminLoginEmail.toLowerCase() === 'nitinkandol321@gmail.com' && adminLoginPassword === 'admin@123') {
      setIsAdminAuthenticated(true);
      setAdminLoginError('');
    } else {
      setAdminLoginError('Invalid email or password.');
    }
  };

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [sharingProduct, setSharingProduct] = useState<Product | null>(null);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Filtering & Search Inputs
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(1000);
  const [minRatingFilter, setMinRatingFilter] = useState<number>(0);

  // Blog Search and filtering
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [selectedBlogCategory, setSelectedBlogCategory] = useState<string>('All');

  // Checkout Step Wizard & Form State
  const [checkoutStep, setCheckoutStep] = useState<1 | 2 | 3>(1);
  const [addressName, setAddressName] = useState('Aarav Sharma');
  const [addressEmail, setAddressEmail] = useState('aarav.sharma@herballyf.in');
  const [addressStreet, setAddressStreet] = useState('A-402, Shanti Vihar, Sector 56');
  const [addressCity, setAddressCity] = useState('Gurugram');
  const [addressState, setAddressState] = useState('Haryana');
  const [addressZip, setAddressZip] = useState('122011');
  
  // Card Payment Input variables
  const [cardNumber, setCardNumber] = useState('4412 8092 1134 5567');
  const [cardName, setCardName] = useState('SIENNA VANCE');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCVV, setCardCVV] = useState('389');
  
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0); 
  const [appliedPromoName, setAppliedPromoName] = useState('');
  const [promoError, setPromoError] = useState('');

  // Admin dynamic states
  const [adminSubTab, setAdminSubTab] = useState<'dashboard' | 'products' | 'orders' | 'blogs' | 'inquiries' | 'promos'>('dashboard');
  const [promoCodes, setPromoCodes] = useState<{ id: string; code: string; discount: number; description: string; timesUsed: number }[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('verdant_promo_codes');
      return saved ? JSON.parse(saved) : [
        { id: 'promo-vegan20', code: 'VEGAN20', discount: 20, description: '20% off all wellness formulas', timesUsed: 4 },
        { id: 'promo-ayush30', code: 'AYUSH30', discount: 30, description: '30% off Ayurvedic products', timesUsed: 2 },
        { id: 'promo-moringa50', code: 'MORINGA50', discount: 50, description: '50% off Moringa Leaves', timesUsed: 0 }
      ];
    }
    return [
      { id: 'promo-vegan20', code: 'VEGAN20', discount: 20, description: '20% off all wellness formulas', timesUsed: 4 },
      { id: 'promo-ayush30', code: 'AYUSH30', discount: 30, description: '30% off Ayurvedic products', timesUsed: 2 },
      { id: 'promo-moringa50', code: 'MORINGA50', discount: 50, description: '50% off Moringa Leaves', timesUsed: 0 }
    ];
  });
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState('15');
  const [newPromoDesc, setNewPromoDesc] = useState('');

  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastType, setBroadcastType] = useState<'promo' | 'system' | 'blog'>('system');
  const [inquiryResponses, setInquiryResponses] = useState<{[key: string]: string}>({});

  const [collapsibleBlogOpen, setCollapsibleBlogOpen] = useState(false);
  const [collapsibleProductOpen, setCollapsibleProductOpen] = useState(false);

  // Selected order for active status tracking
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);

  // Floating active Toasts for instant visual push updates
  const [activeToast, setActiveToast] = useState<{ id: string; title: string; message: string; type: string } | null>(null);

  // Greenish Olive Layout Theme Option (Classic Olive, Wild Sage, Deep Moss)
  const [layoutTheme, setLayoutTheme] = useState<'classic' | "sage" | "moss">('classic');

  // Admin blog creator input fields
  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogExcerpt, setNewBlogExcerpt] = useState('');
  const [newBlogContent, setNewBlogContent] = useState('');
  const [newBlogCategory, setNewBlogCategory] = useState('Ingredient Science');
  const [newBlogImage, setNewBlogImage] = useState('https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800');
  const [newBlogVideo, setNewBlogVideo] = useState('');
  const [newBlogReadTime, setNewBlogReadTime] = useState('4 min read');
  const [newBlogIngredients, setNewBlogIngredients] = useState<string[]>(['Moringa Leaves']);
  
  // Blog SEO Fields
  const [newBlogMetaTitle, setNewBlogMetaTitle] = useState('');
  const [newBlogMetaKeywords, setNewBlogMetaKeywords] = useState('');
  const [newBlogOgKeyword, setNewBlogOgKeyword] = useState('');

  // Admin product creator input fields
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<'Powders' | 'Capsules' | 'Tea Leaves' | 'Blends'>('Powders');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1515252586082-d72027e19277?q=80&w=800');
  const [newProdWeight, setNewProdWeight] = useState('200g');
  const [newProdCapsules, setNewProdCapsules] = useState('');
  const [newProdIngredients, setNewProdIngredients] = useState('100% Organic Moringa Oleifera');
  const [newProdBenefits, setNewProdBenefits] = useState('Supercharges cellular vitality\nSoothes chronic systemic inflammation');

  // Contact Specialist form state
  const [contactName, setContactName] = useState('Sienna Vance');
  const [contactEmail, setContactEmail] = useState('sienna.vance@herbalwellness.com');
  const [contactSubject, setContactSubject] = useState('Dosage Recommendation');
  const [contactProductInquiry, setContactProductInquiry] = useState('');
  const [contactMessage, setContactMessage] = useState('Hello, I was hoping to find research on the recommended daily intake of the organic Moringa leaf powder for raw immune defense during winter. Thank you!');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Sync state with localStorage on changes
  useEffect(() => {
    localStorage.setItem('verdant_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('verdant_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('verdant_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('verdant_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('verdant_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('verdant_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('verdant_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('verdant_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('verdant_promo_codes', JSON.stringify(promoCodes));
  }, [promoCodes]);

  // Utility to append customized simulated push notifications
  const triggerNotification = (title: string, message: string, type: 'promo' | 'order' | 'blog' | 'system') => {
    const newNotif: PushNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false
    };

    setNotifications(prev => [newNotif, ...prev]);
    
    // Set active floating toast
    setActiveToast({
      id: newNotif.id,
      title,
      message,
      type
    });

    // Auto dismiss Toast in 4.5 seconds
    setTimeout(() => {
      setActiveToast((current) => current?.id === newNotif.id ? null : current);
    }, 4500);
  };

  const handleMarkNotifRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllNotifsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    triggerNotification('Status Synchronized', 'All push notifications were checked off.', 'system');
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantitySelected = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id);
      if (existing) {
        return prevCart.map(item => 
          item.product.id === product.id 
          ? { ...item, quantity: Math.min(item.quantity + quantitySelected, product.stock) } 
          : item
        );
      }
      return [...prevCart, { product, quantity: quantitySelected }];
    });

    triggerNotification(
      'Apothecary Bag Updated', 
      `Added ${quantitySelected}x ${product.name} to your cart. Ready for cellular restoration!`, 
      'system'
    );
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.product.id === productId) {
          const targetQty = item.quantity + delta;
          if (targetQty <= 0) return null;
          return { ...item, quantity: Math.min(targetQty, item.product.stock) };
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
    triggerNotification('Item Removed', 'The herbal formula was retracted from your bag.', 'system');
  };

  // Favorites / Preferences toggle
  const handleToggleFavorite = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (favorites.includes(productId)) {
      setFavorites(prev => prev.filter(id => id !== productId));
      triggerNotification('Preference Removed', `"${product.name}" was taken out of your saved formulas.`, 'system');
    } else {
      setFavorites(prev => [...prev, productId]);
      triggerNotification('Product Saved 🌱', `"${product.name}" added to your saved preferences.`, 'system');
    }
  };

  // Add Product Review with instant score average recalculation
  const handleAddReview = (productId: string, rating: number, text: string, username: string) => {
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        if (p.id === productId) {
          const newReviewList = [
            { id: `rev-${Date.now()}`, username, rating, text, date: 'Just now' },
            ...p.reviews
          ];
          const averageRating = newReviewList.reduce((acc, r) => acc + r.rating, 0) / newReviewList.length;
          
          // Trigger push notification about active feedback
          triggerNotification(
            'New Certified Review Written',
            `${username} rate ${p.name} with ${rating} stars!`,
            'system'
          );

          return {
            ...p,
            reviews: newReviewList,
            rating: parseFloat(averageRating.toFixed(1))
          };
        }
        return p;
      });
    });
  };

  // Promotion code integration
  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const cleanInput = promoCodeInput.trim().toUpperCase();
    const matched = promoCodes.find(p => p.code.toUpperCase() === cleanInput);
    if (matched) {
      setPromoDiscount(matched.discount / 100);
      setAppliedPromoName(`${matched.code} (-${matched.discount}%)`);
      setPromoError('');
      triggerNotification('Promo Verified! 🏷️', `${matched.discount}% discount code applied successfully to your cart.`, 'promo');
      
      // Update promo code usage count
      setPromoCodes(prev => prev.map(p => p.id === matched.id ? { ...p, timesUsed: p.timesUsed + 1 } : p));
    } else {
      setPromoError('Unknown promotional discount code. Please verify spelling.');
    }
  };

  // Checkout transaction
  const handleCheckoutCompletion = (e: FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    // Build unique Order object
    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const finalDiscount = subtotal * promoDiscount;
    const finalTotal = subtotal - finalDiscount + 99; // Added ₹99 flat-rate courier

    const newOrder: Order = {
      id: `VRD-${Math.floor(Math.random() * 900000) + 100000}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: [...cart],
      total: parseFloat(finalTotal.toFixed(2)),
      discount: parseFloat(finalDiscount.toFixed(2)),
      status: 'Processing',
      shippingAddress: {
        fullName: addressName,
        email: addressEmail,
        street: addressStreet,
        city: addressCity,
        state: addressState,
        zipCode: addressZip
      },
      trackingLogs: [
        { time: 'Just now', status: 'Order Placed', description: 'Transaction processed and security verification complete.', completed: true },
        { time: 'T+1 hour estimate', status: 'Preparing Formula', description: 'Cold-milling fresh botanical raw sets inside clean apothecary environment.', completed: false },
        { time: 'Pending shipping', status: 'Shipped', description: 'Handed over to carrier for tracking.', completed: false },
        { time: 'Pending delivery', status: 'Delivered', description: 'Package dropped safely in mailbox or entry point.', completed: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    // Clear cart 
    setCart([]);
    setIsCheckoutOpen(false);
    setCheckoutStep(1);
    
    // Set active tracking order
    setTrackingOrder(newOrder);
    
    // Route user to profile to visually see order logs and track package
    setActiveTab('profile');
    
    triggerNotification(
      'Transaction Complete! 🎉', 
      `Order ${newOrder.id} has been logged. Botanical specialists are packing your formula.`, 
      'order'
    );
  };

  // Contact Specialist submit form
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const newInquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name: contactName,
      email: contactEmail,
      subject: contactSubject,
      message: contactMessage,
      productId: contactProductInquiry || undefined,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };

    setInquiries(prev => [newInquiry, ...prev]);
    setContactSubmitted(true);
    
    triggerNotification(
      'Specialist Ticket Logged', 
      `Expert ticket assigned to doctor. A response on "${contactSubject}" will reach ${contactEmail} soon.`, 
      'system'
    );
  };

  // Admin section: Upload a blog post loaded with ingredients!
  const handleCreateBlogPost = (e: FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle.trim() || !newBlogContent.trim()) return;

    const newPost: BlogPost = {
      id: `blog-user-${Date.now()}`,
      title: newBlogTitle,
      excerpt: newBlogExcerpt || 'Discover the active botanical compounds and trace minerals inside this nutrient ingredient.',
      content: newBlogContent,
      image: newBlogImage || 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800',
      videoUrl: newBlogVideo || undefined,
      category: newBlogCategory,
      readTime: newBlogReadTime,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      views: 12,
      likes: 3,
      commentsCount: 0,
      ingredients: newBlogIngredients,
      metaTitle: newBlogMetaTitle,
      metaKeywords: newBlogMetaKeywords,
      ogKeyword: newBlogOgKeyword
    };

    setBlogs(prev => [newPost, ...prev]);
    
    // Reset inputs
    setNewBlogTitle('');
    setNewBlogExcerpt('');
    setNewBlogContent('');
    setNewBlogVideo('');
    setNewBlogMetaTitle('');
    setNewBlogMetaKeywords('');
    setNewBlogOgKeyword('');
    
    // Stay in admin workspace blogs sub-tab!
    setAdminSubTab('blogs');
    setCollapsibleBlogOpen(false);
    
    triggerNotification(
      'Wellness Article Uploaded! ✍️',
      `Your study on "${newPost.title}" was structured and sits on our live apothecary columns!`,
      'blog'
    );
  };

  // Admin section: Add a customized product in shop index
  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdPrice.trim() || !newProdDesc.trim()) return;

    const benefitsArray = newProdBenefits.split('\n').filter(line => line.trim());
    const ingredientsArray = newProdIngredients.split(',').map(item => item.trim());

    const newProduct: Product = {
      id: `prod-user-${Date.now()}`,
      name: newProdName,
      category: newProdCategory,
      price: parseFloat(newProdPrice),
      description: newProdDesc,
      image: newProdImage || 'https://images.unsplash.com/photo-1515252586082-d72027e19277?q=80&w=800',
      benefits: benefitsArray.length > 0 ? benefitsArray : ['Supports overall daily metabolic immunity'],
      ingredients: ingredientsArray.length > 0 ? ingredientsArray : ['Pure botanicals'],
      rating: 5.0,
      stock: 45,
      weight: newProdCategory === 'Capsules' ? undefined : newProdWeight,
      capsuleCount: newProdCategory === 'Capsules' ? parseInt(newProdCapsules) || 90 : undefined,
      reviews: []
    };

    setProducts(prev => [newProduct, ...prev]);
    
    // Reset Form fields
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDesc('');
    setNewProdCapsules('');
    
    // Stay in admin workspace products sub-tab!
    setAdminSubTab('products');
    setCollapsibleProductOpen(false);
    
    triggerNotification(
      'Wellness Product Available!',
      `"${newProduct.name}" added to the apothecary shelves.`,
      'system'
    );
  };

  // Admin Panel helper actions
  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    triggerNotification('Product Removed! 🗑️', 'Formula has been successfully deleted from our inventory listings.', 'system');
  };

  const handleUpdateProductStock = (productId: string, newStock: number) => {
    const stockVal = Math.max(0, newStock);
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: stockVal } : p));
  };

  const handleUpdateProductPrice = (productId: string, newPrice: number) => {
    const priceVal = Math.max(1, newPrice);
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, price: priceVal } : p));
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
    if (trackingOrder?.id === orderId) {
      setTrackingOrder(null);
    }
    triggerNotification('Order Canceled 📦', `Client order ${orderId} has been canceled and purged from active files.`, 'system');
  };

  const handleDeleteBlog = (blogId: string) => {
    setBlogs(prev => prev.filter(b => b.id !== blogId));
    triggerNotification('Article Retracted 📑', 'Health/Science benefit article has been deleted and de-indexed.', 'system');
  };

  const handleCreatePromoCode = (e: FormEvent) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return;
    const cleanCode = newPromoCode.trim().toUpperCase();
    if (promoCodes.some(p => p.code === cleanCode)) {
      triggerNotification('Unique Code Required', `Coupon "${cleanCode}" already exists.`, 'system');
      return;
    }
    const newPromo = {
      id: `promo-${Date.now()}`,
      code: cleanCode,
      discount: parseInt(newPromoDiscount) || 15,
      description: newPromoDesc || `${newPromoDiscount}% generic checkout discount`,
      timesUsed: 0
    };
    setPromoCodes(prev => [...prev, newPromo]);
    setNewPromoCode('');
    setNewPromoDesc('');
    triggerNotification('New Promo Code! 🏷️', `Coupon "${cleanCode}" (${newPromo.discount}%) is now active and valid.`, 'promo');
  };

  const handleDeletePromoCode = (promoId: string) => {
    setPromoCodes(prev => prev.filter(p => p.id !== promoId));
    triggerNotification('Coupon Revoked', 'Discount promo code has been purged and invalidated.', 'system');
  };

  const handleBroadcastNotification = (e: FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle.trim() || !broadcastMessage.trim()) return;
    triggerNotification(broadcastTitle.trim(), broadcastMessage.trim(), broadcastType);
    setBroadcastTitle('');
    setBroadcastMessage('');
    triggerNotification('Broadcast Sent 📢', 'Custom pop-up broadcast has been successfully dispatched to all active connections!', 'system');
  };

  const handleAnswerInquiry = (inquiryId: string) => {
    const responseText = inquiryResponses[inquiryId] || '';
    if (!responseText.trim()) return;

    // We flag this inquiry as responded
    setInquiries(prev => prev.map(inq => {
      if (inq.id === inquiryId) {
        return {
          ...inq,
          subject: inquiryInqLabel(inq.subject)
        };
      }
      return inq;
    }));

    // Trigger local push notification showing simulated success
    const targetInq = inquiries.find(inq => inq.id === inquiryId);
    triggerNotification(
      'Reply Sent! ✉️', 
      `Professional clinical consult sent to ${targetInq?.email || 'patient email'} on subject "${targetInq?.subject || 'Question'}"!`, 
      'system'
    );

    // Clear text
    setInquiryResponses(prev => ({
      ...prev,
      [inquiryId]: ''
    }));
  };

  const inquiryInqLabel = (subject: string) => {
    if (subject.startsWith('[Replied]')) return subject;
    return `[Replied] ${subject}`;
  };

  const handleDeleteInquiry = (inquiryId: string) => {
    setInquiries(prev => prev.filter(inq => inq.id !== inquiryId));
    triggerNotification('Ticket Cleared', 'Inquiry message has been successfully resolved and archived.', 'system');
  };

  // Simulate updating Order Tracking Status from Profile page
  // This turns static mock history into absolute high-fidelity playgrounds!
  const handleAdvanceOrderStatus = (orderId: string) => {
    let advancedStatus = '';
    
    setOrders(prevOrders => {
      return prevOrders.map(o => {
        if (o.id === orderId) {
          let currentStatus = o.status;
          let nextStatus: 'Processing' | 'Preparing' | 'Shipped' | 'Out for Delivery' | 'Delivered' = 'Processing';
          let updateLogText = '';

          if (currentStatus === 'Processing') {
            nextStatus = 'Preparing';
            updateLogText = 'Botanist certified batch. Cold milling complete, sealed inside inert light-proof container.';
          } else if (currentStatus === 'Preparing') {
            nextStatus = 'Shipped';
            updateLogText = 'Botanical parcel handed to courier service. Transiting central sorting hub.';
          } else if (currentStatus === 'Shipped') {
            nextStatus = 'Out for Delivery';
            updateLogText = 'Courier unit cleared hub CO-803, driving transit truck to primary drop destination.';
          } else if (currentStatus === 'Out for Delivery') {
            nextStatus = 'Delivered';
            updateLogText = 'Secure contactless handoff at front porch threshold. Enjoy organic integrity!';
          } else {
            nextStatus = 'Delivered';
            updateLogText = 'Formula delivery cycle was completed successfully.';
          }

          advancedStatus = nextStatus;

          const updatedLogs = o.trackingLogs.map(log => {
            if (log.status === nextStatus || (nextStatus === 'Preparing' && log.status === 'Preparing Formula')) {
              return { ...log, completed: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
            }
            if (nextStatus === 'Shipped' && log.status === 'Shipped') {
              return { ...log, completed: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
            }
            if (nextStatus === 'Delivered' && log.status === 'Delivered') {
              return { ...log, completed: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
            }
            return log;
          });

          // update any intermediate logs too
          const finalLogs = updatedLogs.map(log => {
            if (nextStatus === 'Shipped' && log.status === 'Preparing Formula') return { ...log, completed: true };
            if (nextStatus === 'Out for Delivery' && (log.status === 'Preparing Formula' || log.status === 'Shipped')) return { ...log, completed: true };
            if (nextStatus === 'Delivered') return { ...log, completed: true };
            return log;
          });

          return {
            ...o,
            status: nextStatus,
            trackingLogs: finalLogs
          };
        }
        return o;
      });
    });

    // Update selected tracking order state view
    setTimeout(() => {
      const found = orders.find(o => o.id === orderId);
      if (found) {
        setTrackingOrder(found);
      }
    }, 100);

    triggerNotification(
      'Order Status Advanced! 📦',
      `Your shipment ${orderId} has been updated to "${advancedStatus}". Track live progression.`,
      'order'
    );
  };

  const handleSetOrderStatus = (orderId: string, newStatus: 'Processing' | 'Preparing' | 'Shipped' | 'Out for Delivery' | 'Delivered') => {
    setOrders(prevOrders => {
      return prevOrders.map(o => {
        if (o.id === orderId) {
          const updatedLogs = o.trackingLogs.map(log => {
            const statusName = log.status;
            let isCompleted = false;
            
            if (statusName === 'Order Received') {
              isCompleted = true;
            } else if (statusName === 'Preparing Formula' || statusName === 'Preparing') {
              isCompleted = ['Preparing', 'Shipped', 'Out for Delivery', 'Delivered'].includes(newStatus);
            } else if (statusName === 'Shipped') {
              isCompleted = ['Shipped', 'Out for Delivery', 'Delivered'].includes(newStatus);
            } else if (statusName === 'Out for Delivery') {
              isCompleted = ['Out for Delivery', 'Delivered'].includes(newStatus);
            } else if (statusName === 'Delivered') {
              isCompleted = newStatus === 'Delivered';
            }
            
            return {
              ...log,
              completed: isCompleted,
              time: isCompleted ? (log.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) : ''
            };
          });

          return {
            ...o,
            status: newStatus,
            trackingLogs: updatedLogs
          };
        }
        return o;
      });
    });

    // Update tracking order state if needed
    setTimeout(() => {
      setOrders(current => {
        const found = current.find(o => o.id === orderId);
        if (found && trackingOrder?.id === orderId) {
          setTrackingOrder(found);
        }
        return current;
      });
    }, 100);

    triggerNotification(
      'Shipment Status Updated! 📦',
      `Order ${orderId} has been designated as "${newStatus}" inside tracking ledgers.`,
      'order'
    );
  };

  // Profile preferences form edit
  const handleUpdatePreferences = (e: FormEvent) => {
    e.preventDefault();
    triggerNotification('Preferences Synced', 'Your physical wellness settings and notification routes were saved.', 'system');
  };

  // Filter calculations
  const filteredProducts = products.filter(prod => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.ingredients.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesPrice = prod.price <= priceRange;
    const matchesRating = prod.rating >= minRatingFilter;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(blogSearchQuery.toLowerCase()) || 
                          blog.content.toLowerCase().includes(blogSearchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(blogSearchQuery.toLowerCase());
    
    const matchesCategory = selectedBlogCategory === 'All' || blog.category === selectedBlogCategory;
    return matchesSearch && matchesCategory;
  });

  const cartSubtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = cartSubtotal * promoDiscount;
  const shippingFlat = cartSubtotal > 0 ? 99 : 0;
  const checkoutTotal = cartSubtotal - discountAmount + shippingFlat;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1DE] text-stone-800 antialiased font-sans">
      
      {/* Dynamic interactive greenish olive layout styling overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --color-olive-primary: ${layoutTheme === 'sage' ? '#4A5D4E' : layoutTheme === 'moss' ? '#3C4D27' : '#606C38'};
          --color-olive-secondary: ${layoutTheme === 'sage' ? '#2E3B30' : layoutTheme === 'moss' ? '#1F2A14' : '#283618'};
        }
        /* Overrides for dynamic interactive greenish olive theme updates */
        .bg-\\[\\#606C38\\] {
          background-color: var(--color-olive-primary) !important;
        }
        .text-\\[\\#606C38\\] {
          color: var(--color-olive-primary) !important;
        }
        .border-\\[\\#606C38\\] {
          border-color: var(--color-olive-primary) !important;
        }
        .hover\\:bg-\\[\\#606C38\\]\\/20:hover {
          background-color: rgba(${layoutTheme === 'sage' ? '74, 93, 78' : layoutTheme === 'moss' ? '60, 77, 39' : '96, 108, 56'}, 0.2) !important;
        }
        .bg-\\[\\#606C38\\]\\/10 {
          background-color: rgba(${layoutTheme === 'sage' ? '74, 93, 78' : layoutTheme === 'moss' ? '60, 77, 39' : '96, 108, 56'}, 0.1) !important;
        }
        .bg-\\[\\#606C38\\]\\/15 {
          background-color: rgba(${layoutTheme === 'sage' ? '74, 93, 78' : layoutTheme === 'moss' ? '60, 77, 39' : '96, 108, 56'}, 0.15) !important;
        }
        .accent-\\[\\#606C38\\] {
          accent-color: var(--color-olive-primary) !important;
        }
        .bg-\\[\\#283618\\] {
          background-color: var(--color-olive-secondary) !important;
        }
        .text-\\[\\#283618\\] {
          color: var(--color-olive-secondary) !important;
        }
        .hover\\:bg-\\[\\#283618\\]:hover {
          background-color: var(--color-olive-secondary) !important;
        }
        .border-\\[\\#283618\\] {
          border-color: var(--color-olive-secondary) !important;
        }
      ` }} />
      
      {/* Interactive push notifications Toast container slider */}
      {activeToast && (
        <div 
          className="fixed top-24 right-4 z-50 max-w-sm bg-[#606C38] text-white p-4 rounded-xl shadow-2xl border-2 border-[#DDA15E] flex gap-3 animate-in slide-in-from-right duration-300"
          id="active-push-toast"
        >
          <div className="p-1 bg-[#DDA15E]/20 text-[#DDA15E] rounded-full self-start">
            <Bell size={18} className="animate-bounce" />
          </div>
          <div className="flex-1">
            <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-[#FEFAE0]">Push Update</h5>
            <p className="font-serif font-semibold text-xs mt-0.5">{activeToast.title}</p>
            <p className="text-[11px] text-[#FEFAE0]/80 mt-1 leading-relaxed">{activeToast.message}</p>
          </div>
          <button 
            onClick={() => setActiveToast(null)}
            className="text-white/60 hover:text-white self-start text-xs font-bold font-mono border border-white/20 px-1 rounded hover:bg-white/10"
          >
            ✕
          </button>
        </div>
      )}

      {/* Branded apothecary header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // When changing main page layout views, clear singular detailed sub-views
          setSelectedProduct(null);
          setSelectedBlog(null);
        }}
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
        favoritesCount={favorites.length}
        notifications={notifications}
        onMarkRead={handleMarkNotifRead}
        onClearAll={handleMarkAllNotifsRead}
      />

      {/* Main Container Layout */}
      <main className="flex-1">

        {/* 1. OUR APOTHECARY SHOP LAYOUT */}
        {activeTab === 'shop' && !selectedProduct && (
          <div>
            
            {/* Hero Leaf Intro banner */}
            <section className="bg-radial from-[#606C38] to-[#283618] text-[#FEFAE0] py-16 px-4 md:py-24 relative overflow-hidden text-center">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
                <Leaf size={350} className="fill-current text-white" />
              </div>
              <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none transform -translate-x-12 translate-y-12">
                <Leaf size={350} className="fill-current text-white" />
              </div>

              <div className="max-w-4xl mx-auto space-y-6 relative z-10">
                <span className="bg-[#DDA15E] text-[#283618] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
                  <Sparkles size={12} /> Pure Leaf Miracle Botanicals
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
                  Restore Your Energy With <span className="underline decoration-[#DDA15E] underline-offset-4">Organic Moringa</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-stone-200 font-serif leading-relaxed max-w-2xl mx-auto">
                  Scientifically proven to fight cell inflammation, enrich digestion, and sustain metabolic energy without chemical fatigue. Milled cold, encapsulated vegan, and hand-cut.
                </p>
                <div className="flex flex-wrap gap-4 justify-center pt-4">
                  <button 
                    onClick={() => {
                      setSelectedCategory('All');
                      const shopSec = document.getElementById('shop-listings');
                      shopSec?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-[#DDA15E] hover:bg-[#FEFAE0] hover:text-[#283618] text-[#283618] px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-200 shadow-md transform hover:-translate-y-0.5"
                  >
                    Browse Apothecary
                  </button>
                  <button 
                    onClick={() => {
                      setActiveTab('blog');
                      window.scrollTo({ top: 350, behavior: 'smooth' });
                    }}
                    className="bg-transparent hover:bg-white/10 text-white border-2 border-white/60 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                  >
                    Read Healing Science
                  </button>
                </div>
              </div>

              {/* Trust benefits badges */}
              <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/15 text-center text-xs text-stone-100">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#DDA15E]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <span className="font-bold block">100% Certified Organic</span>
                    <span className="text-[10px] text-stone-300">Pure Moringa crop roots</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#DDA15E]">
                    <ClipboardList size={20} />
                  </div>
                  <div>
                    <span className="font-bold block">Biochemist Approved</span>
                    <span className="text-[10px] text-stone-300">Lab tested for mineral density</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#DDA15E]">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <span className="font-bold block">Eco-Pyramid Packaged</span>
                    <span className="text-[10px] text-stone-300">Biodegradable natural fibers</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-[#DDA15E]">
                    <Truck size={20} />
                  </div>
                  <div>
                    <span className="font-bold block">Freshly Cold-Milled</span>
                    <span className="text-[10px] text-stone-300">Packed at source immediately</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Shop Product Categories & Live Filters Segment */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="shop-listings">
              
              {/* Category Quick Filter badges */}
              <div className="flex flex-wrap gap-2 justify-center mb-8">
                {['All', 'Powders', 'Capsules', 'Tea Leaves', 'Blends'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all ${
                      selectedCategory === cat 
                      ? 'bg-[#606C38] text-white shadow-md scale-102' 
                      : 'bg-[#FEFAE0] text-stone-700 hover:bg-stone-200 border border-stone-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Controls layout */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* 1. Sidebar Filter panel */}
                <div className="bg-[#FEFAE0] p-6 rounded-2xl border border-stone-200 space-y-6 h-fit" id="sidebar-filters">
                  <div className="flex justify-between items-center border-b border-stone-200 pb-3">
                    <h3 className="font-serif font-extrabold text-[#606C38] uppercase text-xs tracking-wider flex items-center gap-2">
                      <Filter size={16} /> Filters
                    </h3>
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('All');
                        setPriceRange(35);
                        setMinRatingFilter(0);
                      }}
                      className="text-[10px] text-red-600 font-bold uppercase tracking-wider hover:underline"
                    >
                      Reset
                    </button>
                  </div>

                  {/* Search Query Input */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold uppercase text-stone-500 tracking-wider">Search Apothecary</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search formulas or ingredients..."
                        className="w-full text-xs bg-white border border-stone-200 rounded-lg pl-8 pr-3 py-2 outline-none focus:border-[#606C38] transition-colors"
                      />
                      <Search className="absolute left-2.5 top-2.5 text-stone-400" size={14} />
                    </div>
                  </div>

                  {/* Price Range Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold uppercase text-stone-500 tracking-wider">Max Price Range</label>
                      <span className="text-xs font-serif font-black text-[#606C38]">₹{priceRange}</span>
                    </div>
                    <input
                      type="range"
                      min="150"
                      max="1000"
                      step="50"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full accent-[#606C38]"
                    />
                    <div className="flex justify-between text-[9px] text-stone-500 font-bold uppercase">
                      <span>₹150</span>
                      <span>₹1000</span>
                    </div>
                  </div>



                  {/* Ingredient highlights guide sidebar card */}
                  <div className="bg-[#283618] text-[#FEFAE0] rounded-xl p-4 space-y-2 text-xs">
                    <span className="text-[10px] bg-[#DDA15E]/20 text-[#DDA15E] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                      Ingredient Highlight
                    </span>
                    <h4 className="font-serif font-bold text-stone-100 mt-1">Moringa Oleifera</h4>
                    <p className="text-[10px] text-stone-300 leading-relaxed font-sans">
                      Widely native to Ayurvedic hills. Delivers 9x more plant protein than plain yogurt and protects cells from environmental strain.
                    </p>
                  </div>

                  {/* Interactive Greenish Olive Layout Section Card */}
                  <div className="bg-[#FEFAE0] rounded-xl p-4 border border-stone-200 text-xs space-y-3 shadow-xs" id="greenish-olive-layout-card">
                    <span className="text-[9px] bg-[#606C38]/10 text-[#606C38] font-bold uppercase tracking-wider px-2 py-1 rounded-full inline-block">
                      🎨 Layout Accent
                    </span>
                    <h4 className="font-serif font-black text-stone-800 text-xs">Greenish Olive Aesthetics</h4>
                    <p className="text-[10px] text-stone-500 leading-relaxed font-sans mt-0.5">
                      Set layout options of <span className="font-semibold text-[#606C38]">herballyf</span>. The icons, backgrounds, badges and controls adjust instantly!
                    </p>
                    
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {[
                        { id: 'classic', name: 'Classic Olive', color: '#606C38' },
                        { id: 'sage', name: 'Wild Sage', color: '#4A5D4E' },
                        { id: 'moss', name: 'Deep Moss', color: '#3C4D27' }
                      ].map((theme) => (
                        <button
                          key={theme.id}
                          onClick={() => {
                            setLayoutTheme(theme.id as any);
                            triggerNotification(
                              'herballyf Theme Applied! 🎨',
                              `The layouts were updated to the beautiful ${theme.name} palette.`,
                              'system'
                            );
                          }}
                          className={`flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all cursor-pointer ${
                            layoutTheme === theme.id 
                              ? 'border-[#606C38] bg-[#606C38]/5 shadow-xs' 
                              : 'border-transparent bg-white hover:bg-stone-50'
                          }`}
                          title={`Switch layout to ${theme.name}`}
                          type="button"
                        >
                          <span 
                            className="w-4 h-4 rounded-full shadow-xxs mb-1 block"
                            style={{ backgroundColor: theme.color }}
                          />
                          <span className="text-[8px] font-bold text-stone-700 font-sans block truncate text-center w-full">
                            {theme.id === 'classic' ? 'classic' : theme.id === 'sage' ? 'sage' : 'moss'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 2. Products grid list */}
                <div className="lg:col-span-3">
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-20 bg-[#FEFAE0] border border-stone-200 rounded-3xl p-6">
                      <HelpCircle size={48} className="text-stone-400 mx-auto mb-4" />
                      <h4 className="font-serif font-black text-stone-800 text-lg">No Formulas Match Your Criteria</h4>
                      <p className="text-stone-500 text-xs mt-1.5 max-w-sm mx-auto">
                        Try adjusting your price brackets or entering a simpler search term like "powder" or "mint" to reveal options.
                      </p>
                      <button 
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedCategory('All');
                          setPriceRange(35);
                          setMinRatingFilter(0);
                        }}
                        className="bg-[#606C38] hover:bg-[#283618] text-white font-bold text-xs px-5 py-2.5 rounded-full mt-6 transition-all"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="products-result-grid animate-fade-in">
                      {filteredProducts.map((prod) => {
                        const isFavorited = favorites.includes(prod.id);
                        return (
                          <div 
                            key={prod.id} 
                            className="bg-[#FEFAE0] rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group justify-between"
                            id={`product-card-${prod.id}`}
                          >
                            <div>
                              {/* Product Image and badges section */}
                              <div className="relative overflow-hidden aspect-video bg-stone-100 cursor-pointer" onClick={() => setSelectedProduct(prod)}>
                                <img 
                                  src={prod.image} 
                                  alt={prod.name} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                                  <span className="bg-[#606C38] text-[#FEFAE0] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                                    {prod.category}
                                  </span>
                                  {prod.stock < 30 && (
                                    <span className="bg-amber-600 text-white text-[9px] font-semibold px-2 py-0.5 rounded-full shadow-sm">
                                      Low Stock
                                    </span>
                                  )}
                                </div>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleFavorite(prod.id);
                                  }}
                                  className="absolute top-2.5 right-2.5 bg-white p-2 rounded-full shadow-sm text-stone-600 hover:text-rose-600 hover:scale-110 active:scale-95 transition-all"
                                  id={`btn-fav-${prod.id}`}
                                >
                                  <Heart size={16} className={isFavorited ? "fill-rose-500 text-rose-500" : ""} />
                                </button>
                              </div>

                              {/* Title description and prices */}
                              <div className="p-4 cursor-pointer" onClick={() => setSelectedProduct(prod)}>
                                <div className="flex items-center gap-1">
                                  <div className="flex text-amber-500">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star 
                                        key={i} 
                                        size={10} 
                                        fill={i < Math.floor(prod.rating) ? 'currentColor' : 'none'}
                                        className="text-amber-500"
                                      />
                                    ))}
                                  </div>
                                  <span className="text-[10px] text-stone-500 font-bold">({prod.reviews.length} reviews)</span>
                                </div>
                                <h4 className="font-serif font-bold text-stone-900 text-sm mt-1 group-hover:text-[#606C38] transition-colors line-clamp-1">
                                  {prod.name}
                                </h4>
                                <p className="text-stone-500 text-[11px] mt-1.5 line-clamp-2 leading-relaxed h-8">
                                  {prod.description}
                                </p>
                                <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-200/50">
                                  <div>
                                    <span className="text-stone-400 text-[10px] block font-bold uppercase">Weight / Size</span>
                                    <span className="text-stone-600 text-[11px] font-bold block">{prod.weight || `${prod.capsuleCount} Veg Caps`}</span>
                                  </div>
                                  <span className="font-serif font-black text-[#606C38] text-sm">₹{prod.price}</span>
                                </div>
                              </div>
                            </div>

                            {/* Buttons footer inside grid item card */}
                            <div className="px-4 pb-4 pt-1 flex gap-2">
                              <button
                                onClick={() => setSelectedProduct(prod)}
                                className="flex-1 border border-stone-300 hover:bg-stone-50 text-stone-700 text-[11px] font-bold py-2 rounded-lg transition-colors active:scale-95"
                                id={`btn-view-${prod.id}`}
                              >
                                Review/Specs
                              </button>
                              <button
                                onClick={() => handleAddToCart(prod, 1)}
                                className="bg-[#606C38] hover:bg-[#283618] text-white p-2 rounded-lg flex items-center justify-center gap-1.5 text-[11px] font-bold px-3 transition-colors active:scale-95"
                                id={`btn-add-${prod.id}`}
                              >
                                <Plus size={12} /> Add Bag
                              </button>
                              <button 
                                onClick={() => setSharingProduct(prod)}
                                className="bg-[#DDA15E]/20 hover:bg-[#DDA15E]/40 text-[#b5651d] p-2 rounded-lg transition-colors"
                                title="Share Product"
                                id={`btn-share-${prod.id}`}
                              >
                                <Share2 size={12} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

            </section>
          </div>
        )}

        {/* 2. SINGLE DETAILED PRODUCT REVIEW MODAL OR FULL SCREEN PAGE VIEW */}
        {activeTab === 'shop' && selectedProduct && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="group mb-6 inline-flex items-center gap-2 text-xs text-stone-600 hover:text-[#606C38] font-bold p-1 border-b border-stone-300 hover:border-[#606C38] transition-colors"
              id="btn-back-to-apothecary"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
              Back to Full Apothecary Catalog
            </button>

            <div className="bg-[#FEFAE0] rounded-3xl p-6 sm:p-8 lg:p-12 border border-stone-200 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Product Visual */}
              <div className="space-y-4">
                <div className="relative aspect-video sm:aspect-square bg-stone-100 rounded-2xl overflow-hidden border border-stone-200">
                  <img src={selectedProduct.image} alt={selectedProduct.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <span className="absolute top-4 left-4 bg-[#606C38] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md">
                    {selectedProduct.category}
                  </span>
                  <button 
                    onClick={() => handleToggleFavorite(selectedProduct.id)}
                    className="absolute top-4 right-4 bg-white p-2.5 rounded-full shadow-md text-stone-600 hover:text-rose-600 hover:scale-105 active:scale-95 transition-all"
                  >
                    <Heart size={18} className={favorites.includes(selectedProduct.id) ? "fill-rose-500 text-rose-500" : ""} />
                  </button>
                </div>
                
                <div className="bg-[#283618] text-[#FEFAE0] rounded-xl p-4 text-xs flex justify-between items-center">
                  <span>Need an expert apothecary dosage guideline?</span>
                  <button 
                    onClick={() => {
                      setContactProductInquiry(selectedProduct.id);
                      setContactSubject(`Dosage inquiry for ${selectedProduct.name}`);
                      setActiveTab('contact');
                      setSelectedProduct(null);
                    }}
                    className="bg-[#DDA15E] text-[#283618] font-bold px-3 py-1 rounded-md hover:bg-stone-100 hover:text-[#283618] transition-all text-[11px]"
                  >
                    Ask Specialist
                  </button>
                </div>
              </div>

              {/* Product Info, benefits, reviews, sharing */}
              <div className="space-y-6">
                <div>
                  <span className="text-xs bg-[#DDA15E]/20 text-[#bc6c25] px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block mb-2">
                    Verified Science-Backed Formula
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
                    {selectedProduct.name}
                  </h2>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-serif text-xl font-black text-[#606C38]">₹{selectedProduct.price}</span>
                    <span className="text-stone-300">|</span>
                    <span className="text-xs text-stone-500 font-semibold">{selectedProduct.weight || `${selectedProduct.capsuleCount} Vegetable Capsules`}</span>
                    <span className="text-stone-300">|</span>
                    <span className={`text-[10px] font-bold uppercase ${selectedProduct.stock > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      {selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock} left)` : 'Out of stock'}
                    </span>
                  </div>
                </div>

                <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-serif italic text-left border-l-4 border-[#606C38] pl-3">
                  "{selectedProduct.description}"
                </p>

                {/* Benefits Checklist */}
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-800 text-xs uppercase tracking-wider">Targeted Biological Outcomes</h4>
                  <ul className="space-y-1.5 text-xs text-stone-600">
                    {selectedProduct.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#606C38] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ingredients tag listing */}
                <div className="space-y-2">
                  <h4 className="font-bold text-stone-800 text-xs uppercase tracking-wider">Formula Ingredients</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProduct.ingredients.map((ing, i) => (
                      <span key={i} className="bg-stone-100 text-stone-700 text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-stone-200">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick actions row */}
                <div className="flex gap-3 pt-4 border-t border-stone-200/50">
                  <button
                    onClick={() => handleAddToCart(selectedProduct, 1)}
                    className="flex-1 bg-[#606C38] hover:bg-[#283618] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 text-sm transition-transform active:scale-98"
                  >
                    <ShoppingBag size={18} /> Add Apothecary Bag
                  </button>
                  <button
                    onClick={() => setSharingProduct(selectedProduct)}
                    className="bg-[#DDA15E] hover:bg-[#b5651d] text-white p-3 rounded-lg transition-transform active:scale-95 flex items-center gap-1 text-xs font-semibold"
                    title="Share Product"
                  >
                    <Share2 size={16} /> <span>Share</span>
                  </button>
                </div>

                {/* Customer Reviews Section */}
                <ReviewList 
                  product={selectedProduct} 
                  onAddReview={(productId, rating, text, username) => handleAddReview(productId, rating, text, username)} 
                />

              </div>

            </div>
          </section>
        )}

        {/* 3. SCIENTIFIC HEALTH INSIGHTS BLOG LAYOUT */}
        {activeTab === 'blog' && !selectedBlog && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* Header intro */}
            <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
              <span className="text-[#606C38] text-xs font-bold uppercase tracking-widest bg-[#606C38]/10 px-3 py-1 rounded-full">
                Moringa Botanical Science & Daily Care
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-stone-900 leading-tight">
                Health Insights: Scientific Ingredients & Benefits
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
                Connect deeply with your medicine. Review scientific wellness studies, clinical herbal analysis, and pure recipes directly curated by medical biochemists.
              </p>

              {/* Blog search + categories filter bar */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={blogSearchQuery}
                    onChange={(e) => setBlogSearchQuery(e.target.value)}
                    placeholder="Search botanical studies or recipes..."
                    className="w-full text-xs bg-[#FEFAE0] border border-stone-200 rounded-lg pl-8 pr-3 py-2.5 outline-none focus:border-[#606C38]"
                  />
                  <Search className="absolute left-2.5 top-3.5 text-stone-400" size={14} />
                </div>
                <select
                  value={selectedBlogCategory}
                  onChange={(e) => setSelectedBlogCategory(e.target.value)}
                  className="bg-[#FEFAE0] text-xs font-bold text-stone-700 border border-stone-200 rounded-lg p-2.5 outline-none"
                >
                  <option value="All">All Scientific Fields</option>
                  <option value="Ingredient Science">Ingredient Science</option>
                  <option value="Immunity">Immunity & Defense</option>
                  <option value="Wellness Habits">Wellness Habits</option>
                  <option value="Recipes">Moringa Recipes</option>
                </select>
              </div>
            </div>

            {/* List ingredient panels for educational background */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
              {INGREDIENT_BENEFITS.map((ing) => (
                <div key={ing.name} className="bg-[#FEFAE0] border border-stone-200 p-4 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-stone-800">
                    <span className="font-serif font-black text-xs block">{ing.name}</span>
                    <Leaf size={12} className="text-[#606C38]" />
                  </div>
                  <span className="text-[10px] text-[#bc6c25] font-bold block bg-[#bc6c25]/10 px-2 py-0.5 rounded w-fit uppercase">
                    {ing.role}
                  </span>
                  <p className="text-[11px] text-stone-600 leading-relaxed font-sans">{ing.benefits}</p>
                  <div className="pt-2 flex flex-wrap gap-1">
                    {ing.highlights.map((h, i) => (
                      <span key={i} className="text-[9px] bg-[#606C38]/10 text-[#606C38] px-1.5 py-0.5 rounded font-mono">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Blogs results lists */}
            {filteredBlogs.length === 0 ? (
              <div className="text-center py-20 bg-stone-100 rounded-3xl p-6 border border-stone-200 max-w-xl mx-auto">
                <HelpCircle size={48} className="text-stone-400 mx-auto mb-3" />
                <h4 className="font-serif font-black text-stone-800 text-sm">No Botanical Articles Found</h4>
                <p className="text-stone-500 text-xs mt-1.5">No search hits registered on this specific component terminology.</p>
                <button 
                  onClick={() => { setBlogSearchQuery(''); setSelectedBlogCategory('All'); }}
                  className="bg-[#606C38] hover:bg-[#283618] text-white text-xs px-4 py-2 rounded-full mt-4 font-bold"
                >
                  Reset Blog Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredBlogs.map((blog) => (
                  <article 
                    key={blog.id} 
                    className="bg-[#FEFAE0] rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-video relative overflow-hidden bg-stone-100">
                        <img src={blog.image} alt={blog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <span className="absolute top-3 left-3 bg-[#606C38] text-[#FEFAE0] text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                          {blog.category}
                        </span>
                        {blog.videoUrl && (
                          <span className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Video size={10} /> Includes Video
                          </span>
                        )}
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-3 text-[10px] text-stone-500">
                          <span className="flex items-center gap-1 font-bold">
                            <Calendar size={12} /> {blog.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} /> {blog.readTime}
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-stone-900 hover:text-[#606C38] transition-colors leading-snug text-sm cursor-pointer" onClick={() => setSelectedBlog(blog)}>
                          {blog.title}
                        </h4>
                        <p className="text-xs text-stone-600 leading-relaxed font-sans line-clamp-2">
                          {blog.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-2 border-t border-stone-100 flex justify-between items-center text-[11px] text-[#606C38]">
                      <div className="flex items-center gap-2.5 text-stone-500">
                        <span className="flex items-center gap-1">
                          <Eye size={12} /> {blog.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp size={12} /> {blog.likes}
                        </span>
                      </div>
                      <button 
                        onClick={() => setSelectedBlog(blog)}
                        className="font-bold cursor-pointer hover:underline flex items-center gap-0.5"
                      >
                        Read study <ChevronRight size={12} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* 4. SINGLE EDITORIAL STUDY READER */}
        {activeTab === 'blog' && selectedBlog && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="article-study-reader">
            <button 
              onClick={() => setSelectedBlog(null)}
              className="group mb-6 inline-flex items-center gap-1.5 text-xs text-stone-600 hover:text-[#606C38] font-bold p-1 border-b border-stone-300"
              id="back-to-blogs-feed-main"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1" />
              Back to Science columns
            </button>

            <article className="bg-[#FEFAE0] rounded-3xl border border-stone-200 shadow-xl overflow-hidden">
              {/* Banner image */}
              <div className="relative aspect-video sm:aspect-3/1 overflow-hidden bg-stone-100">
                <img src={selectedBlog.image} alt={selectedBlog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent flex items-end p-6 md:p-10">
                  <div className="space-y-2 max-w-2xl text-left">
                    <span className="bg-[#DDA15E] text-[#283618] text-[10px] uppercase font-bold px-3 py-1 rounded-full tracking-wider">
                      {selectedBlog.category}
                    </span>
                    <h1 className="font-serif text-xl sm:text-3xl font-bold text-white leading-tight">
                      {selectedBlog.title}
                    </h1>
                  </div>
                </div>
              </div>

              {/* Details strip */}
              <div className="bg-[#606C38] text-[#FEFAE0] py-3 px-6 sm:px-10 flex flex-wrap justify-between items-center text-xs gap-3 font-medium">
                <div className="flex items-center gap-4">
                  <span>Published: {selectedBlog.date}</span>
                  <span>|</span>
                  <span>Estimated: {selectedBlog.readTime}</span>
                  <span>|</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> {selectedBlog.views} scientists reviewed
                  </span>
                </div>
                <button
                  onClick={() => {
                    const currentId = selectedBlog.id;
                    setBlogs(prev => prev.map(b => b.id === currentId ? { ...b, likes: b.likes + 1 } : b));
                    setSelectedBlog(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
                    triggerNotification('Support logged', 'Support indicator incremented on wellness library.', 'system');
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-1 rounded-md flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                  id="btn-like-blog"
                >
                  <ThumbsUp size={12} /> Support study ({selectedBlog.likes})
                </button>
              </div>

              {/* Main article content, layout ingredients tag & optional video */}
              <div className="p-6 sm:p-10 text-stone-800 space-y-6 text-left leading-relaxed">
                
                {/* Embedded Video Player if custom scientific lecture is added */}
                {selectedBlog.videoUrl && (
                  <div className="space-y-2">
                    <h4 className="font-serif font-bold text-xs text-stone-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Play size={12} className="text-[#606C38]" /> Interactive Botanical Lecture
                    </h4>
                    <div className="aspect-video rounded-xl overflow-hidden border border-stone-200 bg-black">
                      <iframe 
                        className="w-full h-full"
                        src={selectedBlog.videoUrl} 
                        title="Herbal lecture video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    </div>
                    <p className="text-[10px] text-stone-500 italic text-center">
                      *Watch our biochemical review highlighting key active compounds and organic preparation guidelines.
                    </p>
                  </div>
                )}

                {/* Article blocks */}
                <div className="prose max-w-none text-xs sm:text-sm text-stone-700 whitespace-pre-line leading-relaxed font-sans font-medium space-y-4">
                  {selectedBlog.content}
                </div>

                {/* Target Ingredient specifications */}
                <div className="p-4 bg-stone-50 rounded-xl space-y-2 border-l-4 border-[#bc6c25]">
                  <h4 className="font-serif font-extrabold text-xs text-[#bc6c25] uppercase tracking-wider">Involved Apothecary Elements:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBlog.ingredients.map((ing, idx) => (
                      <span key={idx} className="bg-white border border-stone-200 text-stone-800 text-[10px] font-mono px-2.5 py-0.5 rounded-md">
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Simulated Article comment fields */}
                <div className="border-t border-stone-200 pt-6">
                  <h4 className="font-serif font-bold text-sm text-stone-800 mb-2">Science Columns Community Dialogue</h4>
                  <p className="text-xs text-stone-500 mb-4 italic">No public logs added yet. Write a clinical query or recipe feedback below!</p>
                  
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Share your perspective on this cellular science..." 
                      className="bg-white border border-stone-200 text-xs px-3 py-2.5 rounded-lg flex-1 outline-none" 
                    />
                    <button 
                      onClick={() => {
                        triggerNotification('Query Logged', 'Message submitted securely to the botanical editor columns.', 'system');
                      }}
                      className="bg-[#606C38] hover:bg-[#283618] text-white text-xs font-bold px-4 py-2.5 rounded-lg"
                    >
                      Post Reply
                    </button>
                  </div>
                </div>

              </div>

            </article>
          </section>
        )}

        {/* 5. CONTACT SPECIALIST APOTHECARY LAYOUT */}
        {activeTab === 'contact' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            <div className="bg-[#FEFAE0] rounded-3xl border border-stone-200 shadow-xl p-8 lg:p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
                <Leaf size={250} className="text-[#606C38]" />
              </div>

              <div className="space-y-3 mb-8">
                <span className="text-xs uppercase font-extrabold text-[#606C38] bg-[#606C38]/10 px-3.5 py-1 rounded-full">
                  Direct Apothecary Expert Consultations
                </span>
                <h2 className="font-serif text-3xl font-black text-stone-900 leading-tight">
                  Connect with a Botanical Specialist
                </h2>
                <p className="text-stone-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Have questions regarding safe daily dosage, turmeric synergy profiles, or shipping pathways? Submit your inquiry ticket securely below.
                </p>
              </div>

              {contactSubmitted ? (
                <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 p-8 rounded-2xl max-w-md mx-auto text-center space-y-4 animate-in zoom-in-95">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center text-emerald-600 mb-2">
                    <CheckCircle2 size={36} />
                  </div>
                  <h4 className="font-serif font-extrabold text-[#283618] text-lg">Inquiry Ticket Logged</h4>
                  <p className="text-xs text-stone-700 leading-relaxed font-medium">
                    Thank you Sienna! Specialist reference token <code className="bg-[#FEFAE0] p-1 rounded font-mono font-bold text-xs text-[#bc6c25]">VRD-TKT-3829</code> has been dispatched securely to <span className="font-bold underline">{contactEmail}</span>. A chemist will reach you soon.
                  </p>
                  <button 
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactMessage('');
                    }}
                    className="bg-[#606C38] hover:bg-[#283618] text-white font-bold text-xs px-6 py-2 rounded-full mt-4"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  
                  {/* Address info */}
                  <div className="space-y-5 md:border-r border-stone-200/50 md:pr-8">
                    <h4 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-200 pb-2 uppercase tracking-wider text-xs">Apothecary Main Office</h4>
                    
                    <div className="flex gap-3 text-xs leading-relaxed">
                      <div className="p-2 bg-[#606C38]/10 text-[#606C38] rounded-full self-start">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <span className="font-bold block text-stone-800">Colorado Office Hub</span>
                        <span className="text-stone-500 block text-[11px]">8460 Botanical Ridge Dr, Suite 400<br />Boulder, CO 80301</span>
                      </div>
                    </div>

                    <div className="flex gap-3 text-xs leading-relaxed">
                      <div className="p-2 bg-[#606C38]/10 text-[#606C38] rounded-full self-start">
                        <Phone size={16} />
                      </div>
                      <div>
                        <span className="font-bold block text-stone-800">Direct Inquiries Phone</span>
                        <span className="text-stone-500 block text-[11px]">+1 (800) 555-MORN<br />Mon - Fri, 9am - 5pm MST</span>
                      </div>
                    </div>

                    <div className="flex gap-3 text-xs leading-relaxed">
                      <div className="p-2 bg-[#606C38]/10 text-[#606C38] rounded-full self-start">
                        <Mail size={16} />
                      </div>
                      <div>
                        <span className="font-bold block text-stone-800">E-mail Ticket Desk</span>
                        <span className="text-stone-500 block text-[11px]">apothecary@verdantmoringa.com</span>
                      </div>
                    </div>

                    <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-[10px] text-stone-600 mt-2 space-y-1">
                      <span className="font-bold block text-[#bc6c25]">Verification Guidelines:</span>
                      <p className="leading-relaxed">All formulas require zero medical scripts but users are advised to verify safety parameters if pregnant or on custom therapy medications.</p>
                    </div>
                  </div>

                  {/* Submit Inquiry Form inputs */}
                  <form onSubmit={handleContactSubmit} className="md:col-span-2 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Your Email</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2.5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Subject Matter</label>
                        <input
                          type="text"
                          required
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2.5 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Relevant product (optional)</label>
                        <select
                          value={contactProductInquiry}
                          onChange={(e) => setContactProductInquiry(e.target.value)}
                          className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2.5 outline-none font-medium"
                        >
                          <option value="">No Product Particular</option>
                          {products.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-stone-500 mb-1">Detailed Message</label>
                      <textarea
                        required
                        rows={5}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Write questions on clinical ingredients, bio-availability..."
                        className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2.5 outline-none"
                      />
                    </div>

                    <div className="text-right">
                      <button
                        type="submit"
                        className="bg-[#606C38] hover:bg-[#283618] text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all active:scale-95 shadow-md"
                        id="btn-submit-inquiry"
                      >
                        File Specialist Ticket
                      </button>
                    </div>
                  </form>

                </div>
              )}

            </div>
          </section>
        )}

        {/* 6. AUTHOR / ADMIN SUITE PANEL */}
        {activeTab === 'admin-blog' && !isAdminAuthenticated && (
          <section className="max-w-md mx-auto px-4 py-24">
            <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-8 shadow-sm">
              <div className="text-center mb-8">
                <div className="inline-flex p-3 bg-[#606C38]/10 text-[#606C38] rounded-full mb-4">
                  <ShieldCheck size={32} />
                </div>
                <h2 className="font-serif font-black text-2xl text-stone-900">Admin Login</h2>
                <p className="text-sm text-stone-500 mt-2">Sign in to access the central command workspace.</p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                {adminLoginError && (
                  <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center">
                    {adminLoginError}
                  </div>
                )}
                
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={adminLoginEmail}
                    onChange={(e) => setAdminLoginEmail(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#606C38] focus:border-transparent transition-all"
                    placeholder="Enter admin email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5 uppercase tracking-wide">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={adminLoginPassword}
                    onChange={(e) => setAdminLoginPassword(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#606C38] focus:border-transparent transition-all"
                    placeholder="Enter password"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#606C38] hover:bg-[#283618] text-white py-3 rounded-lg text-sm font-bold transition-all shadow-md mt-4"
                >
                  Sign In
                </button>
              </form>
            </div>
          </section>
        )}

        {activeTab === 'admin-blog' && isAdminAuthenticated && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            {/* CENTRAL ADMIN SUITE NAVIGATION BANNER */}
            <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 md:p-8 text-left space-y-6 shadow-sm mb-8 animate-in fade-in duration-200">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-200/60 pb-5">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[#606C38]/10 text-[#606C38] px-3 py-1 rounded">
                    Apothecary Headquarters
                  </span>
                  <h2 className="font-serif font-black text-2xl sm:text-3xl text-stone-900 mt-1.5">
                    Central Command Workspace
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Monitor formulation inventory levels, handle customer shipping dispatches, reply to patients, and broadcast science alerts.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to reset the local database? All your checkout orders and new products will revert to defaults.')) {
                        localStorage.clear();
                        window.location.reload();
                      }
                    }}
                    className="bg-stone-205 hover:bg-stone-300 text-stone-700 text-[10px] px-3.5 py-1.5 rounded-lg font-bold transition-all cursor-pointer font-sans"
                    title="Reset to original mock database state"
                  >
                    Reset Database Fields
                  </button>
                </div>
              </div>

              {/* SUB TABS NAVIGATION */}
              <div className="flex flex-wrap gap-1.5 bg-[#FAF7E7]/80 p-1.5 rounded-xl border border-stone-200/50">
                <button
                  onClick={() => setAdminSubTab('dashboard')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'dashboard'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                >
                  <TrendingUp size={14} />
                  Dashboard
                </button>

                <button
                  onClick={() => setAdminSubTab('products')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'products'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                >
                  <Leaf size={14} />
                  Products & Stock
                </button>

                <button
                  onClick={() => setAdminSubTab('orders')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'orders'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                  id="admin-orders-tab-btn"
                >
                  <Truck size={14} />
                  Customer Shipments ({orders.length})
                </button>

                <button
                  onClick={() => setAdminSubTab('blogs')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'blogs'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                >
                  <UploadCloud size={14} />
                  Clinical Science
                </button>

                <button
                  onClick={() => setAdminSubTab('inquiries')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'inquiries'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                >
                  <Mail size={14} />
                  Patient Inquiries ({inquiries.filter(i => !i.subject.startsWith('[Replied]')).length})
                </button>

                <button
                  onClick={() => setAdminSubTab('promos')}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    adminSubTab === 'promos'
                      ? 'bg-[#606C38] text-white shadow-xs'
                      : 'text-stone-600 hover:bg-[#606C38]/5 hover:text-stone-900'
                  }`}
                >
                  <Bell size={14} />
                  Broadcast & Coupons
                </button>
              </div>
            </div>

            {/* TAB SUB-PAGES RENDERING */}
            
            {/* TAB 1: EXECUTIVE DASHBOARD SUMMARY */}
            {adminSubTab === 'dashboard' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                {/* KPI STATS CARDS BLOCK */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-[#FEFAE0] p-5 rounded-2xl border border-stone-200 text-left shadow-xs">
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Gross Sales Ledger</span>
                    <h3 className="font-serif font-black text-xl text-stone-900 mt-1">
                      ₹{orders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
                    </h3>
                    <div className="flex items-center gap-1 mt-1.5 text-[#606C38] text-[9px] font-bold">
                      <span className="bg-[#606C38]/15 text-[#606C38] text-[8px] px-1.5 py-0.5 rounded font-black uppercase">
                        Active Stream
                      </span>
                      <span>Real local data</span>
                    </div>
                  </div>

                  <div className="bg-[#FEFAE0] p-5 rounded-2xl border border-stone-200 text-left shadow-xs">
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Shipments Logged</span>
                    <h3 className="font-serif font-black text-xl text-[#bc6c25] mt-1">
                      {orders.length} orders
                    </h3>
                    <p className="text-[10px] text-stone-500 mt-1.5 font-semibold">
                      {orders.filter(o => o.status !== 'Delivered').length} in active transit
                    </p>
                  </div>

                  <div className="bg-[#FEFAE0] p-5 rounded-2xl border border-stone-200 text-left shadow-xs">
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Formulas Stocked</span>
                    <h3 className="font-serif font-black text-xl text-[#283618] mt-1">
                      {products.length} item types
                    </h3>
                    <p className="text-[10px] text-red-600 mt-1.5 font-extrabold">
                      {products.filter(p => p.stock < 15).length} low stock warnings
                    </p>
                  </div>

                  <div className="bg-[#FEFAE0] p-5 rounded-2xl border border-stone-200 text-left shadow-xs">
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Biomedical Articles</span>
                    <h3 className="font-serif font-black text-xl text-indigo-900 mt-1">
                      {blogs.length} publications
                    </h3>
                    <p className="text-[10px] text-stone-500 mt-1.5">
                      {blogs.reduce((sum, b) => sum + (b.views || 0), 0)} views logged
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* LOW STOCK ALARMS PANEL */}
                  <div className="lg:col-span-2 bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 text-left space-y-4 shadow-sm">
                    <h4 className="font-serif font-bold text-sm text-[#bc6c25] border-b border-stone-250 pb-2.5 uppercase tracking-wider text-xs flex justify-between items-center">
                      <span>⚠️ Formulation Stock Alerts</span>
                      <span className="text-[9px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-black font-sans">SAFE MINIMUM LEVEL: 15</span>
                    </h4>

                    {products.filter(p => p.stock < 15).length === 0 ? (
                      <div className="p-8 text-center text-xs text-stone-500 italic bg-white border border-stone-150 rounded-xl">
                        🌱 Complete botanical listings are sufficiently stocked above safe formulation levels.
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {products.filter(p => p.stock < 15).map(prod => (
                          <div key={prod.id} className="flex justify-between items-center bg-white p-3 border border-stone-150 rounded-xl shadow-2xs hover:border-red-200 transition-colors">
                            <div className="flex items-center gap-3">
                              <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded border" />
                              <div>
                                <h5 className="font-serif font-bold text-xs text-stone-900 leading-tight">{prod.name}</h5>
                                <span className="text-[10px] text-stone-400 uppercase font-black">{prod.category}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3.5">
                              <div className="text-right">
                                <span className="text-[9px] text-stone-400 block font-bold leading-none">In Stock</span>
                                <span className="font-mono text-xs font-black text-red-600 bg-red-50 px-2 py-0.5 rounded inline-block mt-1">{prod.stock} items</span>
                              </div>
                              <button
                                onClick={() => {
                                  handleUpdateProductStock(prod.id, prod.stock + 10);
                                  triggerNotification('Inventory Restocked', `Supplements stock of ${prod.name} expanded.`, 'system');
                                }}
                                className="bg-[#606C38] hover:bg-[#283618] text-white font-black text-[10px] px-3.5 py-1.5 rounded-lg cursor-pointer active:scale-95 transition-all"
                              >
                                Restock +10
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* ADMIN GUIDE BOX */}
                  <div className="bg-[#283618] text-[#FEFAE0] rounded-2xl p-6 text-left space-y-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest bg-[#DDA15E]/20 text-[#DDA15E] px-2.5 py-1 rounded inline-block">
                        Clinician Notes
                      </span>
                      <h4 className="font-serif font-black text-lg text-[#FEFAE0] mt-3">Admin Suite Guide</h4>
                      <p className="text-[11px] text-stone-300 leading-relaxed font-sans mt-2">
                        Welcome to your unified administration ledger dashboard. Navigate pages using tabs above.
                      </p>
                    </div>
                    
                    <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-2 text-[10px] text-stone-300 mt-4 leading-relaxed">
                      <span className="font-bold uppercase text-[#DDA15E]">Database Synchronization:</span>
                      <ul className="list-disc list-inside space-y-1">
                        <li>All edits are locally cached inside browser state logs.</li>
                        <li>Reset Database restores pre-populated formulas anytime.</li>
                        <li>Interactive actions show real visual notification bells!</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PRODUCTS MANAGER */}
            {adminSubTab === 'products' && (
              <div className="space-y-6 animate-in fade-in duration-200 text-left">
                {/* Collapsible publish form */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <button
                    onClick={() => setCollapsibleProductOpen(!collapsibleProductOpen)}
                    className="w-full flex justify-between items-center p-5 font-serif font-black text-sm text-stone-900 hover:bg-[#FEFAE0]/80 transition-all text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Plus size={18} className="text-[#606C38]" /> manufacture & publish new healing remedy formula
                    </span>
                    <span className="text-xs bg-[#606C38]/10 text-[#606C38] px-2.5 py-0.5 rounded font-sans uppercase">
                      {collapsibleProductOpen ? '[ Collapse ]' : '[ Expand Form ]'}
                    </span>
                  </button>

                  {collapsibleProductOpen && (
                    <div className="p-6 sm:p-8 bg-stone-50 border-t border-stone-200 animate-in slide-in-from-top-4 duration-200">
                      <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-semibold">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1 flex-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Product Name</label>
                            <input
                              type="text"
                              required
                              value={newProdName}
                              onChange={(e) => setNewProdName(e.target.value)}
                              placeholder="e.g. Imperial Lemongrass Powder"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium text-stone-800"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Category shelf</label>
                            <select
                              value={newProdCategory}
                              onChange={(e) => setNewProdCategory(e.target.value as any)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-black text-stone-700"
                            >
                              <option value="Powders">Powders</option>
                              <option value="Capsules">Capsules</option>
                              <option value="Tea Leaves">Tea Leaves</option>
                              <option value="Blends">Blends</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Price in Rupees (₹)</label>
                            <input
                              type="number"
                              required
                              min="1"
                              value={newProdPrice}
                              onChange={(e) => setNewProdPrice(e.target.value)}
                              placeholder="e.g. 499"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Weight Unit (e.g. 200g)</label>
                            <input
                              type="text"
                              value={newProdWeight}
                              onChange={(e) => setNewProdWeight(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Capsule Count (If Capsules Category)</label>
                            <input
                              type="text"
                              value={newProdCapsules}
                              onChange={(e) => setNewProdCapsules(e.target.value)}
                              placeholder="e.g. 120"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Image URL address</label>
                            <input
                              type="text"
                              value={newProdImage}
                              onChange={(e) => setNewProdImage(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-mono text-stone-600"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold uppercase text-stone-500">Apothecary Summary Description</label>
                          <textarea
                            required
                            rows={3}
                            value={newProdDesc}
                            onChange={(e) => setNewProdDesc(e.target.value)}
                            placeholder="Sustainably harvested raw attributes..."
                            className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium text-stone-800 leading-relaxed"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Ingredients (comma-separated)</label>
                            <input
                              type="text"
                              required
                              value={newProdIngredients}
                              onChange={(e) => setNewProdIngredients(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Target Benefits (one outcome per line)</label>
                            <textarea
                              rows={2}
                              value={newProdBenefits}
                              onChange={(e) => setNewProdBenefits(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none leading-relaxed font-semibold text-stone-800"
                            />
                          </div>
                        </div>

                        <div className="text-right pt-2">
                          <button
                            type="submit"
                            className="bg-[#606C38] hover:bg-[#283618] text-white font-bold text-xs px-6 py-2.5 rounded-lg active:scale-95 shadow cursor-pointer font-sans"
                            id="btn-add-product-admin"
                          >
                            Publish Core Product
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>

                {/* Products directory matrix */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm">
                  <h4 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-200/60 pb-3 uppercase tracking-wider text-xs">
                    Live Formulations Directory ({products.length} listed)
                  </h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-stone-600 min-w-[700px]">
                      <thead>
                        <tr className="border-b border-stone-200 text-stone-400 font-bold uppercase text-[9px] tracking-wider">
                          <th className="py-2.5 pb-3">Product Remedy details</th>
                          <th className="py-2.5 pb-3 text-center">Category</th>
                          <th className="py-2.5 pb-3 text-center w-28">Price (₹)</th>
                          <th className="py-2.5 pb-3 text-center w-36">Stock Count</th>
                          <th className="py-2.5 pb-3 text-center">Rating</th>
                          <th className="py-2.5 pb-3 text-right">Delete</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-150">
                        {products.map(prod => (
                          <tr key={prod.id} className="hover:bg-white/40 transition-colors">
                            <td className="py-3">
                              <div className="flex items-center gap-3">
                                <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded border" />
                                <div>
                                  <h5 className="font-serif font-black text-stone-900 leading-tight block">{prod.name}</h5>
                                  <span className="font-mono text-[9px] text-stone-400 font-bold block">{prod.id}</span>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 text-center">
                              <span className="bg-[#606C38]/10 text-[#606C38] text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">
                                {prod.category}
                              </span>
                            </td>
                            <td className="py-3 text-center">
                              <div className="flex items-center gap-1 justify-center">
                                <span className="text-stone-400 font-bold">₹</span>
                                <input
                                  type="number"
                                  value={prod.price}
                                  onChange={(e) => handleUpdateProductPrice(prod.id, parseFloat(e.target.value) || 0)}
                                  className="w-16 text-center text-xs p-1 bg-white border border-stone-200 rounded font-serif font-black text-stone-900 focus:border-[#606C38]"
                                />
                              </div>
                            </td>
                            <td className="py-3 text-center">
                              <div className="flex items-center gap-1.5 justify-center">
                                <button
                                  onClick={() => handleUpdateProductStock(prod.id, Math.max(0, prod.stock - 1))}
                                  className="p-1 hover:bg-stone-100 text-stone-600 rounded border border-stone-200 cursor-pointer"
                                >
                                  <Minus size={11} />
                                </button>
                                <input
                                  type="number"
                                  value={prod.stock}
                                  onChange={(e) => handleUpdateProductStock(prod.id, parseInt(e.target.value) || 0)}
                                  className="w-12 text-center text-stone-800 text-xs py-1 bg-white border border-stone-200 font-mono font-bold rounded"
                                />
                                <button
                                  onClick={() => handleUpdateProductStock(prod.id, prod.stock + 1)}
                                  className="p-1 hover:bg-stone-100 text-stone-600 rounded border border-stone-200 cursor-pointer"
                                >
                                  <Plus size={11} />
                                </button>
                              </div>
                            </td>
                            <td className="py-3 text-center font-bold">
                              <div className="flex items-center justify-center gap-0.5">
                                <Star size={11} className="fill-[#bc6c25] text-[#bc6c25]" />
                                <span className="font-serif">{prod.rating.toFixed(1)}</span>
                              </div>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                onClick={() => {
                                  if (confirm(`Are you absolutely sure you want to delete ${prod.name} from the store?`)) {
                                    handleDeleteProduct(prod.id);
                                  }
                                }}
                                className="text-red-600 hover:text-red-900 duration-150 p-1.5 hover:bg-red-50 rounded cursor-pointer"
                                title="Remove Formulation"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: CUSTOMER SHIPMENTS DESK */}
            {adminSubTab === 'orders' && (
              <div className="space-y-6 animate-in fade-in duration-200 text-left text-xs font-semibold">
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm">
                  <h4 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-200 pb-3 uppercase tracking-wider text-xs">
                    Customer Shipments Fulfillment Log ({orders.length} transactions processed)
                  </h4>

                  {orders.length === 0 ? (
                    <div className="p-12 text-center text-stone-500 bg-white border border-stone-150 rounded-2xl space-y-3">
                      <div className="w-12 h-12 bg-stone-100 rounded-full mx-auto flex items-center justify-center text-stone-300">
                        <ClipboardList size={24} />
                      </div>
                      <p className="font-serif font-bold text-stone-800 text-sm">Fulfillment Registry Empty</p>
                      <p className="max-w-md mx-auto text-[10px] text-stone-400 font-sans leading-relaxed">
                        No orders have been submitted inside this browser session memory. Add formulas to checkout bag, complete checkout, and they materialize inside this dispatch hub instantly.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {orders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl border border-stone-200 shadow-2xs overflow-hidden text-left">
                          {/* Header panel */}
                          <div className="bg-stone-50/80 px-4 py-3.5 border-b border-stone-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-black text-[#606C38] text-xs uppercase">Order ID: {order.id}</span>
                                <span className="text-stone-300">|</span>
                                <span className="text-[10px] text-stone-400 font-sans font-black">{order.date}</span>
                              </div>
                              <div className="text-[11px] text-stone-500 mt-1">
                                Buyer: <span className="text-stone-850 font-bold">{order.shippingAddress.fullName}</span> ({order.shippingAddress.email})
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="text-right">
                                <span className="text-[8px] uppercase font-bold text-stone-400 block leading-none">Shipment Status</span>
                                <div className="flex items-center gap-1.5 mt-1">
                                  <select
                                    value={order.status}
                                    onChange={(e) => handleSetOrderStatus(order.id, e.target.value as any)}
                                    className="text-xs p-1.5 bg-white border border-stone-250 rounded font-black text-stone-750 outline-none cursor-pointer hover:bg-stone-100 transition-colors"
                                  >
                                    <option value="Processing">Processing</option>
                                    <option value="Preparing">Preparing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Out for Delivery">Out for Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                  </select>
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  if (confirm(`Do you wish to purge shipment code ${order.id}?`)) {
                                    handleDeleteOrder(order.id);
                                  }
                                }}
                                className="text-stone-400 hover:text-red-700 hover:bg-red-50 transition-all p-1.5 rounded mt-3.5 cursor-pointer self-end"
                                title="Discard / Cancel Order Listing"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Order formulas and pricing */}
                          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Items */}
                            <div className="md:col-span-1 space-y-2">
                              <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider block">Ordered Items</span>
                              <div className="space-y-1.5">
                                {order.items.map((it, idx) => (
                                  <div key={idx} className="flex justify-between text-xs text-stone-700 border-b border-stone-100 pb-1">
                                    <span>{it.quantity}x {it.product.name}</span>
                                    <span className="font-mono text-stone-900 font-bold">₹{it.product.price * it.quantity}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Destination */}
                            <div className="space-y-1 bg-stone-50/50 p-3.5 rounded-lg border border-stone-150/50 text-xs">
                              <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider block mb-2">Shipping Threshold</span>
                              <p className="font-bold text-stone-850">{order.shippingAddress.fullName}</p>
                              <p className="text-stone-600 truncate">{order.shippingAddress.street}</p>
                              <p className="text-stone-500">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                            </div>

                            {/* Financial receipts */}
                            <div className="bg-stone-50/50 p-3.5 rounded-lg border border-[#606C38]/10 text-xs flex flex-col justify-between">
                              <div>
                                <span className="text-[9px] uppercase font-bold text-[#606C38] tracking-wider block mb-2">Receipt ledger</span>
                                <div className="flex justify-between text-stone-500 mb-1">
                                  <span>Gross Subtotal:</span>
                                  <span>₹{(order.total + order.discount - 99).toFixed(2)}</span>
                                </div>
                                {order.discount > 0 && (
                                  <div className="flex justify-between text-emerald-700 mb-1">
                                    <span>Coupon Deduction:</span>
                                    <span>-₹{order.discount.toFixed(2)}</span>
                                  </div>
                                )}
                                <div className="flex justify-between text-stone-500 mb-1">
                                  <span>Speed Courier:</span>
                                  <span>₹99.00</span>
                                </div>
                              </div>
                              <div className="flex justify-between text-stone-950 border-t border-stone-200 pt-2 font-black">
                                <span>Grand Total Paid:</span>
                                <span className="text-sm font-bold font-serif text-[#606C38]">₹{order.total.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>

                          {/* Tracking Log status display */}
                          <div className="px-4 py-2.5 bg-[#FEFAE0]/30 border-t border-stone-100 text-[10px] text-stone-500 flex flex-wrap gap-x-4 gap-y-1 align-center">
                            <span className="font-bold text-stone-700 uppercase">Interactive Logs:</span>
                            {order.trackingLogs.map((log, lIdx) => (
                              <span key={lIdx} className={`flex items-center gap-1 ${log.completed ? 'text-[#606C38] font-bold' : 'text-stone-300 font-medium'}`}>
                                <span>✔</span>
                                <span>{log.status}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: CLINICAL SCIENCE PUBLISHER */}
            {adminSubTab === 'blogs' && (
              <div className="space-y-6 animate-in fade-in duration-200 text-left">
                {/* Collapsible publish blog form */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <button
                    onClick={() => setCollapsibleBlogOpen(!collapsibleBlogOpen)}
                    className="w-full flex justify-between items-center p-5 font-serif font-black text-sm text-stone-900 hover:bg-[#FEFAE0]/80 transition-all text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <UploadCloud size={18} className="text-[#606C38]" /> publish new clinical health benefit study
                    </span>
                    <span className="text-xs bg-[#606C38]/10 text-[#606C38] px-2.5 py-0.5 rounded font-sans uppercase">
                      {collapsibleBlogOpen ? '[ Collapse ]' : '[ Expand Form ]'}
                    </span>
                  </button>

                  {collapsibleBlogOpen && (
                    <div className="p-6 sm:p-8 bg-stone-50 border-t border-stone-200 animate-in slide-in-from-top-4 duration-200">
                      <form onSubmit={handleCreateBlogPost} className="space-y-4 text-xs font-semibold">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Blog Title</label>
                            <input
                              type="text"
                              required
                              value={newBlogTitle}
                              onChange={(e) => setNewBlogTitle(e.target.value)}
                              placeholder="e.g. Moringa Antioxidants vs Brain Health"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Category Tag</label>
                            <select
                              value={newBlogCategory}
                              onChange={(e) => setNewBlogCategory(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-bold text-stone-700"
                            >
                              <option value="Ingredient Science">Ingredient Science</option>
                              <option value="Immunity">Immunity & Defense</option>
                              <option value="Wellness Habits">Wellness Habits</option>
                              <option value="Recipes">Moringa Recipes</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Cover Graphic URL</label>
                            <input
                              type="text"
                              value={newBlogImage}
                              onChange={(e) => setNewBlogImage(e.target.value)}
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-mono text-stone-600"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Video Embed URL (Optional)</label>
                            <input
                              type="text"
                              value={newBlogVideo}
                              onChange={(e) => setNewBlogVideo(e.target.value)}
                              placeholder="e.g. https://www.youtube.com/embed/dQw4w9WgXcQ"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-mono"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold uppercase text-stone-500">Brief Hook Excerpt</label>
                          <input
                            type="text"
                            value={newBlogExcerpt}
                            onChange={(e) => setNewBlogExcerpt(e.target.value)}
                            placeholder="One-sentence studies outcome summarizing antioxidant advantages..."
                            className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Meta Title (SEO)</label>
                            <input
                              type="text"
                              value={newBlogMetaTitle}
                              onChange={(e) => setNewBlogMetaTitle(e.target.value)}
                              placeholder="SEO Meta Title"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">Keywords (SEO)</label>
                            <input
                              type="text"
                              value={newBlogMetaKeywords}
                              onChange={(e) => setNewBlogMetaKeywords(e.target.value)}
                              placeholder="organic, moringa, tea"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase text-stone-500">OG Keyword</label>
                            <input
                              type="text"
                              value={newBlogOgKeyword}
                              onChange={(e) => setNewBlogOgKeyword(e.target.value)}
                              placeholder="superfood"
                              className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold uppercase text-stone-500">Clinical Body Text / Medical Studies</label>
                          <textarea
                            required
                            rows={6}
                            value={newBlogContent}
                            onChange={(e) => setNewBlogContent(e.target.value)}
                            placeholder="Study outlines, biochemistry, dosage guides..."
                            className="w-full text-xs p-2.5 bg-white border border-stone-200 rounded-lg outline-none font-medium text-stone-800 leading-relaxed"
                          />
                        </div>

                        {/* Ingredients ticker */}
                        <div className="space-y-2">
                          <label className="block text-[10px] font-bold uppercase text-stone-500">Tag Botanical Ingredients Involved</label>
                          <div className="flex flex-wrap gap-2">
                            {['Moringa Leaves', 'Ginger', 'Turmeric', 'Lemongrass', 'Mint', 'Black Pepper'].map((ing) => {
                              const hasIng = newBlogIngredients.includes(ing);
                              return (
                                <button
                                  key={ing}
                                  type="button"
                                  onClick={() => {
                                    if (hasIng) {
                                      setNewBlogIngredients(prev => prev.filter(x => x !== ing));
                                    } else {
                                      setNewBlogIngredients(prev => [...prev, ing]);
                                    }
                                  }}
                                  className={`px-3 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                                    hasIng 
                                      ? 'bg-[#606C38] text-white' 
                                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                                  }`}
                                >
                                  {ing}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="text-right pt-2">
                          <button
                            type="submit"
                            className="bg-[#606C38] hover:bg-[#283618] text-white font-bold text-xs px-6 py-2.5 rounded-lg active:scale-95 shadow cursor-pointer font-sans"
                          >
                            Publish Science Article
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>

                {/* Published blog entries list */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm">
                  <h4 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-200 pb-3 uppercase tracking-wider text-xs">
                    Live Biomedical Publications Ledger ({blogs.length} articles active)
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {blogs.map(blog => (
                      <div key={blog.id} className="bg-white p-4 rounded-xl border border-stone-200 flex gap-4 hover:border-[#606C38]/30 transition-all shadow-2xs">
                        <img src={blog.image} alt={blog.title} referrerPolicy="no-referrer" className="w-16 h-16 object-cover rounded-md border text-[9px] text-[10px] hover:scale-105 transition-transform font-sans" />
                        <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black uppercase truncate">
                                {blog.category}
                              </span>
                              <span className="text-[8px] text-[#bc6c25] font-black tracking-tighter shrink-0">{blog.date}</span>
                            </div>
                            <h5 className="font-serif font-extrabold text-xs text-stone-905 leading-snug mt-1 truncate">{blog.title}</h5>
                            <p className="text-[10px] text-stone-500 leading-tight truncate mt-0.5 font-medium">{blog.excerpt}</p>
                          </div>

                          <div className="flex justify-between items-center mt-2.5 border-t border-stone-100 pt-2 text-[10px] font-bold text-stone-400">
                            <span className="flex items-center gap-1"><Eye size={11} /> {blog.views} matches</span>
                            <button
                              onClick={() => {
                                if (confirm(`Are you absolutely sure you want to delete ${blog.title}?`)) {
                                  handleDeleteBlog(blog.id);
                                }
                              }}
                              className="text-red-600 hover:text-red-900 flex items-center gap-1 font-bold cursor-pointer hover:bg-red-50 px-1.5 py-0.5 rounded transition-all"
                            >
                              <Trash2 size={11} /> Withdraw
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: PATIENT SPEC-TIKT INQUIRIES */}
            {adminSubTab === 'inquiries' && (
              <div className="space-y-6 animate-in fade-in duration-200 text-left">
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm">
                  <h4 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-200 pb-3 uppercase tracking-wider text-xs">
                    Patient Specialist Consultation Tickets ({inquiries.length} archives)
                  </h4>

                  {inquiries.length === 0 ? (
                    <div className="p-12 text-center text-xs text-stone-500 italic bg-white border border-stone-150 rounded-2xl space-y-3">
                      <div className="w-12 h-12 bg-stone-100 rounded-full mx-auto flex items-center justify-center text-stone-300">
                        <Mail size={24} />
                      </div>
                      <p className="font-bold text-stone-800 font-serif text-sm">Patient Consult Transcripts Clear</p>
                      <p className="max-w-md mx-auto text-[10px] text-stone-400 leading-relaxed font-sans font-semibold">
                        No customer consultant requests are indexed in local storage state. Submit query logs via "Contact Specialist" page and they register instantly!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {inquiries.map(inq => {
                        const hasReplied = inq.subject.startsWith('[Replied]');
                        return (
                          <div key={inq.id} className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200 space-y-3.5 shadow-2xs text-left animate-in zoom-in-95 duration-150">
                            <div className="flex justify-between items-start gap-3 flex-wrap border-b border-stone-100 pb-3">
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className={`text-[9px] uppercase px-2 py-0.5 rounded font-black ${
                                    hasReplied ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-850 animate-pulse'
                                  }`}>
                                    {hasReplied ? 'Resolved Consultation' : 'Requires Practitioner Action'}
                                  </span>
                                  <span className="text-stone-300">|</span>
                                  <span className="text-[10px] text-stone-400 font-bold font-mono">{inq.id}</span>
                                </div>
                                <h5 className="font-serif font-black text-stone-950 text-xs sm:text-sm mt-1">
                                  {inq.subject}
                                </h5>
                                <p className="text-[10px] text-stone-500 mt-0.5 leading-tight font-semibold">
                                  Logged by: <span className="text-stone-800 font-bold">{inq.name}</span> (<span className="underline">{inq.email}</span>) on {inq.date}
                                </p>
                              </div>

                              <button
                                onClick={() => {
                                  if (confirm('Acknowledge and delete patient record transcript?')) {
                                    handleDeleteInquiry(inq.id);
                                  }
                                }}
                                className="text-stone-400 hover:text-red-700 p-1 rounded hover:bg-stone-50 transition-all cursor-pointer"
                                title="Remove File Ticket"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>

                            <p className="text-stone-700 text-xs bg-stone-50 p-3.5 border border-stone-150 rounded-lg italic font-medium leading-relaxed">
                              "{inq.message}"
                            </p>

                            {/* Response draft form */}
                            <div className="space-y-1.5 pt-2 border-t border-stone-100">
                              <span className="block text-[9px] uppercase font-bold text-stone-400 font-sans">
                                Send Clinic Reply Response (Email Trigger)
                              </span>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={inquiryResponses[inq.id] || ''}
                                  onChange={(e) => setInquiryResponses(prev => ({ ...prev, [inq.id]: e.target.value }))}
                                  placeholder={hasReplied ? "Draft another reply response stream to client..." : "Write clinical advisory note, cellular dietary suggestion..."}
                                  className="flex-1 bg-stone-50 hover:bg-white focus:bg-white text-xs px-3 py-2 border border-stone-200 rounded-lg outline-none transition-all focus:border-[#606C38]"
                                />
                                <button
                                  onClick={() => handleAnswerInquiry(inq.id)}
                                  className="bg-[#283618] hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-bold active:scale-95 transition-all cursor-pointer font-sans"
                                >
                                  Send Reply
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 6: PROMOTIONS & POP-UP BROADCAST SPREE */}
            {adminSubTab === 'promos' && (
              <div className="space-y-8 animate-in fade-in duration-200 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Promo codes coupons ledger */}
                  <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm text-left">
                    <h4 className="font-serif font-black text-sm text-stone-900 border-b border-stone-200 pb-3 uppercase tracking-wider text-xs flex justify-between items-center">
                      <span>🏷️ store checkout coupon codes</span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-black font-sans">DISCOUNT SUITE</span>
                    </h4>

                    {/* New Code Form */}
                    <form onSubmit={handleCreatePromoCode} className="space-y-3 bg-white p-4 border border-stone-150 rounded-xl">
                      <span className="text-[10px] uppercase font-bold text-stone-500 block pb-1 border-b">Create New Discount Rate</span>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-stone-400 uppercase">Promo Code</label>
                          <input
                            type="text"
                            required
                            value={newPromoCode}
                            onChange={(e) => setNewPromoCode(e.target.value)}
                            placeholder="e.g. CELLULAR40"
                            className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded font-mono uppercase font-bold text-stone-850 focus:border-[#606C38] outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-stone-400 uppercase">Discount Code (%)</label>
                          <input
                            type="number"
                            required
                            min="5"
                            max="90"
                            value={newPromoDiscount}
                            onChange={(e) => setNewPromoDiscount(e.target.value)}
                            className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded font-mono font-bold text-stone-850 focus:border-[#606C38] outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-stone-400 uppercase">Deduction Description Label</label>
                        <input
                          type="text"
                          value={newPromoDesc}
                          onChange={(e) => setNewPromoDesc(e.target.value)}
                          placeholder="e.g. 40% discount for summer botanical brews"
                          className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded text-stone-700 focus:border-[#606C38] outline-none font-medium"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#606C38] hover:bg-[#283618] text-white text-xs font-bold py-2 rounded-lg cursor-pointer transition-all active:scale-95 shadow-2xs font-sans"
                      >
                        Launch Active Coupon Rate
                      </button>
                    </form>

                    {/* Active codes lists */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[9px] uppercase font-black text-stone-400 tracking-wider block">Currently Activated List</span>
                      <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                        {promoCodes.map(promo => (
                          <div key={promo.id} className="flex justify-between items-center bg-white p-3 border border-stone-150 rounded-xl hover:border-emerald-200 transition-all shadow-3xs">
                            <div className="text-left">
                              <div className="flex items-center gap-2">
                                <span className="font-mono font-black text-xs text-stone-900 bg-stone-100 px-2 py-0.5 rounded leading-none">{promo.code}</span>
                                <span className="text-[11px] font-black font-sans text-[#606C38]">-{promo.discount}% Off</span>
                              </div>
                              <span className="text-[10px] text-stone-400 font-bold block mt-1 leading-tight font-sans">{promo.description}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="text-right text-[10px]">
                                <span className="text-stone-400 block font-bold text-[8px] uppercase">Uses</span>
                                <span className="font-mono font-black text-[#bc6c25] bg-[#bc6c25]/10 px-1.5 py-0.2 rounded">{promo.timesUsed} runs</span>
                              </div>
                              <button
                                onClick={() => handleDeletePromoCode(promo.id)}
                                className="text-stone-300 hover:text-red-700 duration-150 rounded p-1 hover:bg-stone-50 cursor-pointer"
                                title="Revoke promo"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Manual custom push announcements */}
                  <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-4 shadow-sm text-left">
                    <h4 className="font-serif font-black text-sm text-stone-900 border-b border-stone-200 pb-3 uppercase tracking-wider text-xs flex justify-between items-center">
                      <span>📢 PUSH UPDATE BROADCASTING</span>
                      <span className="text-[10px] bg-[#606C38]/15 text-stone-850 px-2 py-0.5 rounded font-black font-sans">CLIENT BROADCAST</span>
                    </h4>

                    <form onSubmit={handleBroadcastNotification} className="space-y-3 bg-white p-4 border border-stone-150 rounded-xl">
                      <span className="text-[10px] uppercase font-bold text-stone-500 block pb-1 border-b">Broadcast Push Alert</span>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-stone-400 uppercase">Banner Title</label>
                          <input
                            type="text"
                            required
                            value={broadcastTitle}
                            onChange={(e) => setBroadcastTitle(e.target.value)}
                            placeholder="e.g. Premium Restock! 🍃"
                            className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded font-sans font-extrabold text-stone-800 focus:border-[#606C38] outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[8px] font-bold text-stone-400 uppercase font-sans">Feed Category</label>
                          <select
                            value={broadcastType}
                            onChange={(e) => setBroadcastType(e.target.value as any)}
                            className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded font-sans font-bold text-stone-700 outline-none cursor-pointer"
                          >
                            <option value="promo">Promo Alert Highlight</option>
                            <option value="system">System Notification</option>
                            <option value="blog">Science column</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[8px] font-bold text-stone-400 uppercase">Broadcast Bullet description</label>
                        <textarea
                          required
                          rows={3}
                          value={broadcastMessage}
                          onChange={(e) => setBroadcastMessage(e.target.value)}
                          className="w-full text-xs p-2 bg-[#FEFAE0]/35 border rounded font-sans text-stone-700 focus:border-[#606C38] outline-none leading-relaxed font-semibold"
                          placeholder="e.g. Newly formulated certified organic tea parcels have landed on shelves. Try coupon MORINGA50 for 50% discount!"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#283618] hover:bg-black text-white text-xs font-serif font-black py-2.5 rounded-lg cursor-pointer transition-all active:scale-95 shadow"
                      >
                        Push Notification Broadcast
                      </button>
                    </form>

                    <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 text-[11px] text-stone-500 leading-relaxed space-y-1">
                      <span className="font-bold block text-stone-700">Connecting Marketing Alert Dots:</span>
                      <p>
                        Dispatched alerts will instantly illuminate the header notification bell dot in red! Checking the alerts will reveal your customized announcement, demonstrating real full-stack reactivity.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </section>
        )}

        {/* 7. USER PROFILE & TRACKING DASHBOARD */}
        {activeTab === 'profile' && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Profile Card & Settings fields */}
              <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 space-y-6 h-fit text-left">
                <div className="flex items-center gap-4 border-b border-stone-200/60 pb-4">
                  <img src={userProfile.avatar} alt="User avatar" referrerPolicy="no-referrer" className="w-16 h-16 rounded-full object-cover border-2 border-[#606C38]" />
                  <div>
                    <h3 className="font-serif font-black text-stone-900 text-base">{userProfile.fullName}</h3>
                    <p className="text-[11px] text-stone-500 leading-tight">{userProfile.email}</p>
                    <span className="text-[10px] bg-[#606C38] text-white px-2 py-0.5 rounded-full inline-block mt-1 font-semibold">
                      Rank: Gold Member (120 pts)
                    </span>
                  </div>
                </div>

                <form onSubmit={handleUpdatePreferences} className="space-y-4 text-xs font-semibold">
                  <h4 className="font-serif uppercase font-bold text-[10px] text-stone-500 tracking-wider">Saved Preferences</h4>
                  
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-stone-500 uppercase">Primary Wellness Focus</label>
                    <select
                      value={userProfile.savedPreferences.primaryIngredientInterest}
                      onChange={(e) => {
                        const val = e.target.value;
                        setUserProfile(p => ({
                          ...p,
                          savedPreferences: { ...p.savedPreferences, primaryIngredientInterest: val }
                        }));
                      }}
                      className="w-full text-xs p-2 bg-white border border-stone-250 rounded outline-none font-medium"
                    >
                      <option value="Moringa Oleifera">Moringa Cellular Anti-Aging</option>
                      <option value="Immunity Defense">Seasonal Immunological Defense</option>
                      <option value="Gut Flora">Gastric Gut Flora & Metabolism</option>
                    </select>
                  </div>

                  {/* Push channel toggle preference */}
                  <div className="space-y-2.5 pt-2 border-t border-stone-200/50">
                    <label className="flex items-center gap-2 cursor-pointer text-stone-700">
                      <input 
                        type="checkbox"
                        checked={userProfile.savedPreferences.newsletter}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setUserProfile(p => ({
                            ...p,
                            savedPreferences: { ...p.savedPreferences, newsletter: checked }
                          }));
                          triggerNotification('Notification preferences matching!', `Weekly apothecary research dispatch turns ${checked ? 'ON' : 'OFF'}.`, 'system');
                        }}
                        className="accent-[#606C38]" 
                      />
                      <span>Receive email scientific journals</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer text-stone-700">
                      <input 
                        type="checkbox"
                        checked={userProfile.savedPreferences.smsAlerts}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setUserProfile(p => ({
                            ...p,
                            savedPreferences: { ...p.savedPreferences, smsAlerts: checked }
                          }));
                          triggerNotification('SMS route mutated', `Instant order tracking messages flagged ${checked ? 'ACTIVE' : 'INACTIVE'}.`, 'system');
                        }}
                        className="accent-[#606C38]" 
                      />
                      <span>Enable SMS order status tracking</span>
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-[#606C38] hover:bg-[#283618] text-white text-xs py-2 rounded-lg font-bold mt-2"
                  >
                    Sync Profile Details
                  </button>
                </form>

                {/* Saved products block */}
                <div className="border-t border-stone-200/60 pt-4 space-y-3">
                  <h4 className="font-serif uppercase font-bold text-[10px] text-stone-500 tracking-wider">Save Preferred Formulas ({favorites.length})</h4>
                  {favorites.length === 0 ? (
                    <p className="text-[11px] text-stone-500 italic">No items stored. Click the heart icon on any superfood card to save here.</p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {favorites.map((favId) => {
                        const prod = products.find(p => p.id === favId);
                        if (!prod) return null;
                        return (
                          <div key={favId} className="flex gap-2 items-center bg-white p-2 border border-stone-150 rounded-lg">
                            <img src={prod.image} alt={prod.name} referrerPolicy="no-referrer" className="w-10 h-10 object-cover rounded" />
                            <div className="flex-1 min-w-0">
                              <span className="font-bold block text-stone-800 text-[11px] truncate">{prod.name}</span>
                              <span className="text-[10px] text-[#606C38] font-bold">₹{prod.price}</span>
                            </div>
                            <button 
                              onClick={() => {
                                setSelectedProduct(prod);
                                setActiveTab('shop');
                              }}
                              className="text-[9px] font-bold text-[#606C38] bg-[#606C38]/10 hover:bg-[#606C38]/20 px-2 py-1 rounded"
                            >
                              View
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Order Histories and Live Tracking timelines */}
              <div className="lg:col-span-2 text-left space-y-6">
                
                {/* Active Tracking order timeline widget */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 shadow-md space-y-4">
                  <h3 className="font-serif font-extrabold text-[#606C38] uppercase text-xs tracking-wider flex items-center gap-2">
                    <Truck size={18} /> Order Tracking Status System
                  </h3>

                  {trackingOrder ? (
                    <div className="space-y-4 animate-in fade-in duration-200" id="live-order-tracker">
                      <div className="bg-[#606C38] text-white p-3 rounded-lg flex flex-wrap justify-between items-center text-xs gap-2">
                        <div>
                          <span className="text-[10px] text-stone-200 block uppercase font-bold">In-Transit ID</span>
                          <span className="font-mono font-bold text-[#FEFAE0]">{trackingOrder.id}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-stone-200 block uppercase font-bold">Courier Status</span>
                          <span className="font-serif font-black underline decoration-[#DDA15E] underline-offset-2">{trackingOrder.status}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-stone-200 block uppercase font-bold">Total Bill</span>
                          <span className="font-bold">₹{trackingOrder.total}</span>
                        </div>
                      </div>

                      {/* Timeline progression bar */}
                      <div className="space-y-4 relative pl-6 border-l-2 border-stone-300 ml-3 py-1">
                        {trackingOrder.trackingLogs.map((log, idx) => {
                          const isDone = log.completed;
                          return (
                            <div key={idx} className="relative">
                              {/* Indicator badge circle */}
                              <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full flex items-center justify-center border ${
                                isDone 
                                ? 'bg-emerald-600 border-emerald-600 text-white' 
                                : 'bg-white border-stone-300 text-stone-400'
                              }`}>
                                {isDone ? '✓' : '•'}
                              </div>
                              <div className="text-xs">
                                <div className="flex items-center gap-2">
                                  <span className={`font-bold ${isDone ? 'text-stone-900' : 'text-stone-400'}`}>{log.status}</span>
                                  <span className="text-[9px] text-stone-400 font-mono italic">({log.time})</span>
                                </div>
                                <p className={`text-[11px] mt-0.5 leading-normal ${isDone ? 'text-stone-600' : 'text-stone-400'}`}>{log.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Advance tracking simulation trigger button */}
                      <div className="bg-orange-50/70 border border-orange-200/60 p-3.5 rounded-lg flex flex-wrap justify-between items-center text-xs gap-3">
                        <div className="flex-1">
                          <span className="font-bold text-orange-900 block text-[11px]">Interactive Stage Simulation:</span>
                          <p className="text-[10px] text-stone-600 leading-normal">Our system simulates carrier steps instantly in real-time. Advance shipment status manually to see tracking notifications trigger.</p>
                        </div>
                        <button
                          onClick={() => handleAdvanceOrderStatus(trackingOrder.id)}
                          disabled={trackingOrder.status === 'Delivered'}
                          className={`px-4 py-2 rounded-md font-bold text-white transition-all text-xs active:scale-95 shrink-0 ${
                            trackingOrder.status === 'Delivered' 
                            ? 'bg-stone-300 text-stone-500 cursor-not-allowed' 
                            : 'bg-emerald-700 hover:bg-emerald-800'
                          }`}
                          id="btn-advance-shipping-status"
                        >
                          {trackingOrder.status === 'Delivered' ? 'Delivery Complete' : 'Advance Courier Stage'}
                        </button>
                      </div>

                    </div>
                  ) : (
                    <div className="p-8 text-center bg-stone-50 border border-stone-200 rounded-xl text-stone-500 italic text-xs">
                      No active tracked delivery package. Select any historical order invoice below to lock onto target tracking coordinates.
                    </div>
                  )}
                </div>

                {/* Historic Orders */}
                <div className="bg-[#FEFAE0] rounded-2xl border border-stone-200 p-6 shadow-md space-y-4">
                  <h3 className="font-serif font-extrabold text-[#606C38] uppercase text-xs tracking-wider border-b border-stone-200 pb-3">
                    Apothecary Transaction History ({orders.length})
                  </h3>

                  {orders.length === 0 ? (
                    <div className="text-center py-8 text-stone-500 italic text-xs">
                      Your historic apothecary bag ledger is currently empty. Shop formulas above and checkout to record transactions!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {orders.map((order) => {
                        const isSelectedTracked = trackingOrder?.id === order.id;
                        return (
                          <div 
                            key={order.id} 
                            onClick={() => setTrackingOrder(order)}
                            className={`border rounded-xl p-4 transition-all cursor-pointer text-xs space-y-2.5 ${
                              isSelectedTracked 
                              ? 'bg-stone-50 border-[#606C38] ring-2 ring-[#606C38]/20' 
                              : 'bg-white border-stone-200 hover:bg-stone-50'
                            }`}
                          >
                            <div className="flex flex-wrap justify-between items-center gap-2">
                              <div>
                                <span className="font-mono font-bold text-stone-800 block">ID: {order.id}</span>
                                <span className="text-[10px] text-stone-400 block">{order.date}</span>
                              </div>
                              <div className="text-right">
                                <span className="bg-[#DDA15E]/15 text-[#bc6c25] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider block">
                                  {order.status}
                                </span>
                              </div>
                            </div>

                            {/* Item summaries */}
                            <div className="border-t border-b border-stone-100 py-2 space-y-1">
                              {order.items.map((it, i) => (
                                <div key={i} className="flex justify-between text-[11px] text-stone-600">
                                  <span>{it.quantity}x {it.product.name}</span>
                                  <span>₹{it.product.price * it.quantity}</span>
                                </div>
                              ))}
                            </div>

                            <div className="flex justify-between items-center text-[10px] text-stone-400">
                              <span>Click to track coordinates in live dashboard timeline</span>
                              <span className="font-serif font-black text-stone-900 text-xs">₹{order.total}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

            </div>
          </section>
        )}

      </main>

      {/* FOOTER AND PROMO NEWSLETTER */}
      <Footer 
        onAddNotification={triggerNotification} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedProduct(null);
          setSelectedBlog(null);
        }}
        onOpenAbout={() => setShowAboutModal(true)}
      />

      {/* ABOUT US MODAL OVERLAY */}
      {showAboutModal && (
        <AboutModal onClose={() => setShowAboutModal(false)} />
      )}

      {/* SOCIAL MEDIA PRODUCT SHARING OVERLAY MODAL */}
      {sharingProduct && (
        <ShareModal 
          product={sharingProduct} 
          onClose={() => setSharingProduct(null)} 
          onAddNotification={triggerNotification}
        />
      )}

      {/* FULL APOTHECARY BAG & CHECKOUT SLIDE DRAWER BAR */}
      <div className="fixed top-0 bottom-0 right-0 z-50">
        
        {/* Cart Drawer Panel widget floating toggle button inside corner */}
        {cart.length > 0 && !isCartOpen && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-[#606C38] text-white p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 duration-150 animate-bounce"
            id="floating-cart-toggler"
          >
            <ShoppingBag size={22} />
            <span className="bg-[#FEFAE0] text-[#606C38] text-xs font-black rounded-full px-2 py-0.5">
              {cart.reduce((acc, i) => acc + i.quantity, 0)}
            </span>
          </button>
        )}

        {/* Backdrop overlay */}
        {isCartOpen && (
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity z-50"
            onClick={() => setIsCartOpen(false)}
          ></div>
        )}

        {/* Actual drawer sheet panel */}
        <div 
          className={`fixed top-0 bottom-0 right-0 w-full max-w-md bg-[#FEFAE0] border-l border-stone-250 shadow-2xl flex flex-col justify-between transition-transform duration-300 z-55 ${
            isCartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          id="cart-overlay-drawer"
        >
          {/* Drawer Header */}
          <div className="bg-[#606C38] text-white p-4 flex justify-between items-center">
            <h3 className="font-serif font-bold text-base tracking-wide flex items-center gap-1.5">
              <ShoppingBag size={18} /> Apothecary Bag Inventory
            </h3>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="text-white hover:bg-white/10 p-1 rounded-full transition-all"
              id="btn-close-cart-panel"
            >
              ✕ Close
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" id="cart-drawer-items">
            {cart.length === 0 ? (
              <div className="text-center py-24 space-y-4">
                <ShoppingBag size={48} className="text-stone-300 mx-auto" strokeWidth={1} />
                <h4 className="font-serif font-bold text-stone-750 text-sm">Your Apothecary Bag is Empty</h4>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">Browse our Moringa tea infusions, cold-milled powders and premium capsules list to update health status!</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#606C38] hover:bg-[#283618] text-white text-xs px-5 py-2.5 rounded-full font-bold inline-block"
                >
                  Retrieve Formulas
                </button>
              </div>
            ) : (
              <div className="space-y-3 text-left">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 bg-white p-3 rounded-xl border border-stone-150 relative">
                    <img src={item.product.image} alt={item.product.name} referrerPolicy="no-referrer" className="w-16 h-16 object-cover rounded-lg border border-stone-100" />
                    <div className="flex-1 min-w-0 pr-6">
                      <span className="text-[10px] text-[#bc6c25] font-bold uppercase">{item.product.category}</span>
                      <h4 className="font-serif font-bold text-stone-900 text-xs truncate">{item.product.name}</h4>
                      <p className="text-[11px] text-[#606C38] font-bold mt-0.5">₹{item.product.price}</p>
                      
                      {/* Quantity control */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                          className="bg-stone-100 hover:bg-stone-200 text-stone-800 p-1 rounded text-xs select-none"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-mono font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                          className="bg-stone-100 hover:bg-stone-200 text-stone-800 p-1 rounded text-xs select-none"
                          disabled={item.quantity >= item.product.stock}
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(item.product.id)}
                      className="absolute top-3 right-3 text-stone-400 hover:text-red-600 p-1"
                      title="De-select item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart pricing summaries and code triggers */}
          {cart.length > 0 && (
            <div className="bg-[#FEFAE0] border-t border-stone-200 p-4 space-y-4">
              
              {/* Promo code fields */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  placeholder="Insert Promo Code"
                  className="bg-white border border-stone-350 text-xs px-3 py-2 rounded-lg flex-1 font-mono uppercase focus:border-[#606C38]"
                />
                <button
                  type="submit"
                  className="bg-[#283618] hover:bg-stone-900 text-white text-xs px-4 py-2 rounded-lg font-bold"
                >
                  Verify Code
                </button>
              </form>

              {promoError && <p className="text-[10px] text-red-600 font-bold">{promoError}</p>}
              {appliedPromoName && (
                <div className="flex justify-between items-center text-[11px] bg-emerald-50 text-emerald-800 p-2 border border-emerald-100 rounded-md">
                  <span className="font-bold flex items-center gap-1">🏷️ Code applied: {appliedPromoName}</span>
                  <button 
                    onClick={() => { setPromoDiscount(0); setAppliedPromoName(''); }}
                    className="underline text-[10px]"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* Bill breakdown */}
              <div className="space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between font-medium">
                  <span>Subtotal:</span>
                  <span>₹{cartSubtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between font-bold text-emerald-700">
                    <span>Discount code:</span>
                    <span>-₹{discountAmount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between font-medium">
                  <span>Flat Shipping Carrier Rate:</span>
                  <span>₹{shippingFlat}</span>
                </div>
                <div className="flex justify-between font-black text-stone-900 text-sm pt-2 border-t border-stone-200">
                  <span>Order Total:</span>
                  <span>₹{checkoutTotal.toFixed(0)}</span>
                </div>
              </div>

              {/* Action buttons */}
              {isCheckoutOpen ? (
                <div className="space-y-3 bg-white p-4 border border-stone-200 rounded-xl animate-in fade-in duration-200 text-left">
                  <div className="flex justify-between items-center border-b border-stone-200 pb-2 mb-2">
                    <span className="font-serif font-black text-stone-850 text-xs uppercase flex items-center gap-1 font-sans">
                      <CreditCard size={14} className="text-[#606C38]" /> Secure Checkout
                    </span>
                    <button 
                      onClick={() => setIsCheckoutOpen(false)}
                      className="text-[10px] font-bold uppercase text-red-600"
                    >
                      Back Drawer
                    </button>
                  </div>

                  <form onSubmit={handleCheckoutCompletion} className="space-y-3">
                    
                    {/* STEP 1: Shipping Addresses fields */}
                    {checkoutStep === 1 && (
                      <div className="space-y-2.5 animate-in slide-in-from-right duration-250">
                        <span className="text-[10px] font-bold text-[#bc6c25] block uppercase tracking-wider">Step 1: Recipient Courier Address</span>
                        
                        <div className="row gap-2 flex">
                          <input
                            type="text"
                            required
                            value={addressName}
                            onChange={(e) => setAddressName(e.target.value)}
                            placeholder="Full Name"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded focus:bg-white"
                          />
                          <input
                            type="email"
                            required
                            value={addressEmail}
                            onChange={(e) => setAddressEmail(e.target.value)}
                            placeholder="Email Coordinates"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded focus:bg-white"
                          />
                        </div>

                        <input
                          type="text"
                          required
                          value={addressStreet}
                          onChange={(e) => setAddressStreet(e.target.value)}
                          placeholder="Street Address, Appt #"
                          className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                        />

                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            required
                            value={addressCity}
                            onChange={(e) => setAddressCity(e.target.value)}
                            placeholder="City"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                          />
                          <input
                            type="text"
                            required
                            value={addressState}
                            onChange={(e) => setAddressState(e.target.value)}
                            placeholder="State"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                          />
                          <input
                            type="text"
                            required
                            value={addressZip}
                            onChange={(e) => setAddressZip(e.target.value)}
                            placeholder="Zip Code"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => setCheckoutStep(2)}
                          className="w-full bg-[#606C38] hover:bg-[#283618] text-white text-xs py-2 rounded font-bold"
                        >
                          Proceed Payment Gateways
                        </button>
                      </div>
                    )}

                    {/* STEP 2: Credit Card and final checkout */}
                    {checkoutStep === 2 && (
                      <div className="space-y-2.5 animate-in slide-in-from-right duration-250 text-left">
                        <span className="text-[10px] font-bold text-[#bc6c25] block uppercase tracking-wider">Step 2: Secure Payment Vault</span>
                        
                        {/* Custom credit card mockup aesthetic */}
                        <div className="bg-linear-to-tl from-[#283618] to-[#606C38] text-[#FEFAE0] rounded-xl p-4 space-y-3 shadow-md relative overflow-hidden">
                          <div className="absolute -bottom-10 -right-10 opacity-10">
                            <Leaf size={120} />
                          </div>
                          <div className="flex justify-between items-center text-[10px] font-bold text-[#DDA15E]">
                            <span>BOTANICAL SHIELD PAY</span>
                            <Leaf size={14} />
                          </div>
                          <div className="text-base font-mono tracking-wider pt-2">{cardNumber || '•••• •••• •••• ••••'}</div>
                          <div className="flex justify-between items-end pt-2 text-[9px] uppercase font-mono">
                            <div>
                              <span className="text-stone-300 block text-[7px]">CARDHOLDER CHOSEN</span>
                              <span className="font-bold">{cardName || 'YOUR FULL NAME'}</span>
                            </div>
                            <div className="flex gap-4">
                              <div>
                                <span className="text-stone-300 block text-[7px]">EXPIRY</span>
                                <span className="font-bold">{cardExpiry || 'MM/YY'}</span>
                              </div>
                              <div>
                                <span className="text-stone-300 block text-[7px]">CVV</span>
                                <span className="font-bold">•••</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Payment form edits */}
                        <div className="space-y-2">
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="Card Number"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                          />
                          <input
                            type="text"
                            required
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value.toUpperCase())}
                            placeholder="Name on Card"
                            className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                          />
                          <div className="flex gap-2">
                            <input
                              type="text"
                              required
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="Exp MM/YY"
                              className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                            />
                            <input
                              type="password"
                              required
                              maxLength={4}
                              value={cardCVV}
                              onChange={(e) => setCardCVV(e.target.value)}
                              placeholder="CVV"
                              className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded"
                            />
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setCheckoutStep(1)}
                            className="w-1/3 border border-stone-300 text-stone-600 text-xs py-2 rounded"
                          >
                            Back Block
                          </button>
                          <button
                            type="submit"
                            className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs py-2 rounded font-bold"
                            id="btn-complete-checkout-pay"
                          >
                            Transact Clear (₹{checkoutTotal.toFixed(0)})
                          </button>
                        </div>
                      </div>
                    )}

                  </form>
                </div>
              ) : (
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-[#606C38] hover:bg-[#283618] text-white py-3 rounded-xl font-bold text-sm tracking-wide transition-colors"
                  id="checkout-drawer-step-opener"
                >
                  Secure Apothecary Checkout
                </button>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
