(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "INGREDIENT_BENEFITS",
    ()=>INGREDIENT_BENEFITS,
    "INITIAL_BLOGS",
    ()=>INITIAL_BLOGS,
    "INITIAL_PRODUCTS",
    ()=>INITIAL_PRODUCTS
]);
const INITIAL_PRODUCTS = [
    {
        id: 'prod-moringa-powder-pristine',
        name: 'Pristine Organic Moringa Powder',
        description: '100% pure, raw, and sun-dried Moringa Oleifera leaf powder sourced directly from organic farms in Rajasthan. Sustained-energy superfood packed with 90+ nutrients, 46 antioxidants, and all 9 essential amino acids to revitalize daily cellular health.',
        benefits: [
            'Increases natural defense systems and immunity',
            'Provides pure physical and mental energy without caffeine crashes',
            'Fosters sound digestion and cellular detoxification',
            'Supports healthy blood sugar and blood pressure levels'
        ],
        ingredients: [
            '100% FSSAI Certified Organic Moringa Oleifera Leaves'
        ],
        price: 349,
        category: 'Powders',
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
        stock: 45,
        weight: '250g',
        reviews: [
            {
                id: 'rev-pristine-1',
                username: 'Aarav Sharma',
                rating: 5,
                text: 'This powder is bright green and extremely fresh. It blends standard buttermilk or water perfectly and the natural sustained alertness throughout the day is remarkable.',
                date: 'May 14, 2026'
            },
            {
                id: 'rev-pristine-2',
                username: 'Priyanka Deshmukh',
                rating: 4,
                text: 'An excellent earthy organic base to start the day. The flavor is very herbal and authentic, which I love. Truly therapeutic.',
                date: 'May 20, 2026'
            }
        ]
    },
    {
        id: 'prod-moringa-capsules-active',
        name: 'Moringa Leaf Active Capsules',
        description: 'High-potency organic moringa powder encapsulated in easy-to-digest veg shells. Perfect for active professionals in metropolitan cities, wellness travelers, and anyone requiring quick daily supplementation to combat stress and fatigue.',
        benefits: [
            'Highly concentrated minerals for rapid absorption',
            'Protects body against oxidative damage',
            'Excellent natural booster for busy morning routines',
            '100% travel-friendly and easy ingestible format'
        ],
        ingredients: [
            'Organic Moringa Oleifera Extract (500mg)',
            'Vegan Cellulose Capsule'
        ],
        price: 549,
        category: 'Capsules',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=800&auto=format&fit=crop',
        stock: 60,
        capsuleCount: 120,
        reviews: [
            {
                id: 'rev-caps-1',
                username: 'Dr. Anjali Rao',
                rating: 5,
                text: 'Super high bioavailability. Standard supplements usually trigger mild stomach warmth, but these organic Moringa capsules are extremely gentle on the digestive tract and highly restorative.',
                date: 'May 08, 2026'
            }
        ]
    },
    {
        id: 'prod-moringa-tea-loose',
        name: 'Soleil Moringa Herbal Infusion Tea',
        description: 'Loose cut dried Moringa leaves gently blended with citrus zest and lemongrass. Brews a restorative, brilliant golden-green infusion that is caffeine-free, mildly sweet, and deeply grounding for peaceful evening reflections.',
        benefits: [
            'Calming evening beverage with zero caffeine',
            'Soothes digestive spasms and alleviates bloating',
            'Rich in polyphenols supporting youthful skin elasticity',
            'Delightful earthy sweet herbal aroma'
        ],
        ingredients: [
            'Organic Dried Moringa Leaf Strips',
            'Sustainably Farmed Lemongrass',
            'Organic Lemon Zest'
        ],
        price: 299,
        category: 'Tea Leaves',
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop',
        stock: 30,
        weight: '100g',
        reviews: [
            {
                id: 'rev-tea-1',
                username: 'Kedar Nair',
                rating: 5,
                text: 'The absolute best evening tea. Zero caffeine yet deeply restorative. The hint of lemongrass and lemon zest cuts through the slight earthy taste of plain Moringa perfectly.',
                date: 'May 19, 2026'
            }
        ]
    },
    {
        id: 'prod-moringa-ginger-immunity',
        name: 'Moringa & Ginger Wellness Blend',
        description: 'Synergistic powder combination bringing together the restorative vitality of deep-forest Ginger and pure Moringa. Ideal for warm lattes, nourishing broths, and immunity-strengthening morning smoothies.',
        benefits: [
            'Alleviates mild seasonal inflammation and allergy response',
            'Soothes core digestive lining and gut flora',
            'Warms system and enhances vital circulation',
            'Provides high levels of Gingerol and Chlorophyll'
        ],
        ingredients: [
            'Organic Moringa Oleifera Powder (70%)',
            'Zingiber Officinale Ginger Root Powder (30%)'
        ],
        price: 449,
        category: 'Blends',
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=800&auto=format&fit=crop',
        stock: 25,
        weight: '200g',
        reviews: [
            {
                id: 'rev-ginger-1',
                username: 'Kirti Sen',
                rating: 4,
                text: 'This blend has an amazing spicy warmth. Highly effective for curing afternoon bloating. I make a custom herbal latte with almond milk and honey.',
                date: 'May 11, 2026'
            }
        ]
    },
    {
        id: 'prod-moringa-mint-bags',
        name: 'Zen Mint Moringa Pyramids',
        description: 'Premium biodegradable pyramid tea bags stuffed with dried moringa and spearmint leaves. Releases an ultra-refreshing minty flavor that opens the sinuses, cleanses the palate, and cools the stomach instantly.',
        benefits: [
            'Refreshing mint flavor leaves breath fresh and clean',
            'Perfect digestive aid after rich meals',
            'Increases mental focus and spatial alertness',
            'Quick double-brew strength inside individual pyramids'
        ],
        ingredients: [
            'Organic Dried Moringa Leaves',
            'Organic Spearmint Leaves',
            'Organic Peppermint Extract'
        ],
        price: 249,
        category: 'Tea Leaves',
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?q=80&w=800&auto=format&fit=crop',
        stock: 50,
        capsuleCount: 24,
        reviews: []
    },
    {
        id: 'prod-gold-moringa-caps',
        name: 'Vedic Moringa Gold Plus Capsules',
        description: 'Premium capsule formulation enriched with Organic Turmeric Extract and BioPerine black pepper root for absolute bio-availability. Delivers concentrated structural joint comfort, anti-inflammatory support, and vascular benefits.',
        benefits: [
            'Significantly reduces physical swelling and joint stiffening',
            'Enhanced with Black Pepper for up to 2000% higher turmeric absorption',
            'Promotes liver health and lipid metabolism stability',
            'Powerful natural anti-aging defense compounds'
        ],
        ingredients: [
            'Organic Moringa Extract (400mg)',
            'Organic Turmeric Root Extract (200mg)',
            'BioPerine® Piperine (5mg)',
            'Vegan Capsule'
        ],
        price: 699,
        category: 'Capsules',
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=800&auto=format&fit=crop',
        stock: 40,
        capsuleCount: 90,
        reviews: [
            {
                id: 'rev-gold-1',
                username: 'Dr. Vikram Malhotra',
                rating: 5,
                text: 'Absolutely life-changing for joint wellness. The turmeric-pepper combination solves of all my issues after physical workouts. Highly recommend this formulation!',
                date: 'May 25, 2026'
            }
        ]
    }
];
const INITIAL_BLOGS = [
    {
        id: 'blog-miracle-tree',
        title: 'Moringa Oleifera: Understanding the Science Behind the Miracle Tree',
        excerpt: 'Explore the peer-reviewed biochemical benefits of Moringa, from combating oxidative stress to nourishing cellular mitochondria with trace enzymes.',
        content: `For thousands of years, traditional wellness systems across Southern Asia and East Africa have referred to Moringa Oleifera as "The Miracle Tree." In modern scientific literature, this modest tree is rapidly receiving recognition as one of nature’s most diverse biochemically active superfoods.

Moringa leaves are exceptionally loaded with concentrated vitamins and elements:
- It contains **seven times more vitamin C** than typical sweet oranges.
- It supplies **three times the iron** found in premium spinach.
- It features all **nine essential amino acids** necessary for muscle synthesis, a rarity for botanical plant sources.

### Deep Immune Support and Anti-Inflammatory Pathways
At the core of Moringa’s benefit is its high content of Isothiocyanates, Quercetin, and Chlorogenic Acid. These molecular agents assist the body’s innate response pathways. Research hints that chlorogenic acid can contribute to balancing blood lipid counts and insulin processing, while quercetin works on a cardiovascular level by supporting nitric oxide regulation.

Adding just a single teaspoon of organic powder into your morning smoothie can replenish trace trace elements that modern processed foods fail to supply. Whether you ingest it via custom brewed tea bags or as encapsulated concentrated capsules, this organic asset provides stable fuel for sustained vitality.`,
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        category: 'Ingredient Science',
        readTime: '4 min read',
        date: 'May 12, 2026',
        views: 1420,
        likes: 245,
        commentsCount: 14,
        ingredients: [
            'Moringa Leaves'
        ]
    },
    {
        id: 'blog-moringa-vs-greentea',
        title: 'Moringa Infusion vs. Traditional Green Tea: The Ultimate Wellness Duel',
        excerpt: 'A nutritional comparison between the legendary Camellia sinensis green tea and the caffeine-free, vitamin-packed Moringa infusion.',
        content: `Green tea has long held the crown as the ultimate therapeutic beverage. However, a new challenger represents a formidable alternative for health enthusiasts: Moringa infusion.

### Caffeine Content and Jitter-Free Energy
While Green Tea is famous for its moderate L-Theanine and caffeine content, it can still trigger nervous jitters or disrupt deep sleep patterns in caffeine-sensitive individuals. Moringa Tea is entirely caffeine-free, offering sustained restoration by delivering iron, magnesium, and active B-complex vitamins that naturalize metabolism pathways without taxing the nervous glands.

### Antioxidant Concentration Profiles
While both herbs offer abundant catechins (EGCG in green tea), Moringa features higher concentrations of minerals and raw protein compounds. Moringa contains active chlorophyll, carotenoids, and vitamin K which strengthen bones and cellular repair mechanisms.

If you are looking for a gentle, restorative infusion that stabilizes your state without affecting your sleep cycle, Moringa or Moringa-Lemongrass teas are your ideal companion. Try replacing your afternoon espresso with a cup of Soleil Lemongrass Moringa infusion and observe the difference!`,
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop',
        category: 'Immunity',
        readTime: '5 min read',
        date: 'May 18, 2026',
        views: 984,
        likes: 189,
        commentsCount: 8,
        ingredients: [
            'Moringa Leaves',
            'Lemongrass'
        ]
    },
    {
        id: 'blog-capsule-bioavailability',
        title: 'How BioPerine and Turmeric Drastically Enhance Moringa Supplementation',
        excerpt: 'The science behind our Gold Plus Capsule. Learn how Black Pepper extract (piperine) enhances the systemic bioavailability of Ayurvedic herbs.',
        content: `When you consume a superfood, your wellness outcome depends vastly on a factor called **bioavailability**—how much of the active compound actually makes it past the gastric acids and liver enzymes into your bloodstream.

In ancient Ayurvedic recipes, active ingredients are rarely formulated in isolation. Instead, herbs are blended with spices to catalyze therapeutic power. This is the logic driving our **Vedic Moringa Gold Plus Capsules**.

### The Synergy of Curcumin & Piperine
Turmeric contains curcumin, a potent natural anti-inflammatory agent. However, consumed raw, the biological utilization rate of curcumin is extremely low. Enter black pepper's active extract, piperine.

Peer-reviewed studies indicate that piperine:
1. Inhibits liver metabolizing enzymes that attempt to dismantle curcumin.
2. Increases cellular-level permeability in the digestive tracts.
3. Boosts turmeric absorption rates by **up to 2,000%**.

By grouping Moringa extract with Turmeric and Piperine, we have engineered a systemic powerhouse. It goes to work quickly, clearing cell debris, supporting flexible joints, and speeding athletic recovery scores after intense fatigue.`,
        image: 'https://images.unsplash.com/photo-1610970881699-44a55b4cfd87?q=80&w=800&auto=format&fit=crop',
        category: 'Wellness Habits',
        readTime: '6 min read',
        date: 'May 22, 2026',
        views: 1104,
        likes: 211,
        commentsCount: 19,
        ingredients: [
            'Moringa Leaves',
            'Turmeric',
            'Black Pepper'
        ]
    }
];
const INGREDIENT_BENEFITS = [
    {
        name: 'Moringa Oleifera',
        role: 'Primary Adaptogen & Nutrient Base',
        benefits: 'Contains over 90 vitamins, 46 antioxidants, high plant-based protein, anti-aging compounds, and minerals like magnesium, iron, and potassium.',
        highlights: [
            '9 Essential Amino Acids',
            'High Isothiocyanates',
            'Supports blood sugar control'
        ]
    },
    {
        name: 'Ginger (Zingiber officinale)',
        role: 'Digestive & Anti-Inflammatory Catalyst',
        benefits: 'Known for its highly thermogenic gingerol compounds. Stimulates digestive metabolism, alleviates nausea, and acts as a circulation booster.',
        highlights: [
            'Eases muscle stiffness',
            'Soothes chronic bloating',
            'Combats seasonal chills'
        ]
    },
    {
        name: 'Turmeric (Curcuma longa)',
        role: 'Joint Comfort & Cellular Shield',
        benefits: 'Rich in curcuminoids. Formidable anti-radical properties that soothe joint aches and promote cardiovascular lining longevity.',
        highlights: [
            'Curcumin compounds',
            'Natural detox support',
            'Enhances neural tissue integrity'
        ]
    },
    {
        name: 'Lemongrass',
        role: 'Aromatic Soother & Detoxification Aid',
        benefits: 'Mildly diuretic herb loaded with citral. Releases systemic water retention and provides deeply fresh citric notes that quiet busy thoughts.',
        highlights: [
            'Citral anti-fungal action',
            'Calms stomach cramping',
            'Restores skin clarity'
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_data_ts_0n52mge._.js.map