export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    subCategory?: string;
    image: string;
    description: string;
};

export const products: Product[] = [
    // SAREES
    {
        id: 's1',
        name: 'Royal Maroon Banarasi Silk',
        price: 25000,
        category: 'sarees',
        subCategory: 'banarasi',
        image: '/images/cat_saree.png', // Reusing placeholder for now
        description: 'Authentic handwoven Banarasi silk saree in deep maroon with gold zari work.'
    },
    {
        id: 's2',
        name: 'Emerald Green Paithani',
        price: 32000,
        category: 'sarees',
        subCategory: 'paithani',
        image: '/images/cat_saree.png',
        description: 'Traditional Paithani saree featuring peacock motifs and a rich zari border.'
    },
    {
        id: 's3',
        name: 'Red Bandhani Georgette',
        price: 15000,
        category: 'sarees',
        subCategory: 'bandhani',
        image: '/images/cat_saree.png',
        description: 'Vibrant red Bandhani saree on pure georgette fabric.'
    },

    // SUITS
    {
        id: 'st1',
        name: 'Pastel Peach Lucknowi Anarkali',
        price: 18500,
        category: 'suits',
        subCategory: 'lucknowi',
        image: '/images/cat_suit.png',
        description: 'Elegant Lucknowi Chikankari work on pastel peach georgette.'
    },
    {
        id: 'st2',
        name: 'Midnight Blue Velvet Suit',
        price: 22000,
        category: 'suits',
        subCategory: 'party-wear',
        image: '/images/cat_suit.png',
        description: 'Luxurious velvet suit with intricate silver zardosi embroidery.'
    },

    // LEHENGAS
    {
        id: 'l1',
        name: 'Crimson Bridal Lehenga',
        price: 85000,
        category: 'lehengas',
        subCategory: 'bridal',
        image: '/images/cat_lehenga.png',
        description: 'Heavily embroidered crimson lehenga for the perfect bride.'
    },

    // FABRICS
    {
        id: 'f1',
        name: 'Pure Raw Silk Fabric',
        price: 2500,
        category: 'fabrics',
        subCategory: 'silk',
        image: '/images/cat_saree.png',
        description: 'Price per meter. 100% pure raw silk in various colors.'
    }
];

export const categoriesMap: Record<string, string> = {
    'sarees': 'Sarees',
    'suits': 'Suits',
    'lehengas': 'Lehengas',
    'anarkalis': 'Anarkalis',
    'fabrics': 'Fabrics',
    'all': 'All Collections'
};
