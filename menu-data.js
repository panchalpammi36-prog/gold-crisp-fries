window.MENU_ITEMS = [
  {
    id: 'classic-golden-fries',
    name: 'Classic Golden Fries',
    category: 'fries',
    badge: 'Best Seller',
    badgeClass: 'badge--gold',
    price: 4.49,
    rating: '4.9',
    reviews: 310,
    prepTime: '8-10 min',
    calories: '380 kcal',
    emoji: '🍟',
    image: null,
    shortDesc: 'Crisp Idaho russets tossed in fine-flake sea salt.',
    fullDesc:
      'Hand-cut from premium Idaho russet potatoes and double-fried in pure peanut oil at 375°F for a shatteringly crisp golden exterior and a fluffy, steamy interior. Tossed mid-air the second they leave the fryer with natural fine-flake sea salt.',
    highlights: ['Double-Fried at 375°F', '100% Idaho Russets', 'Fine-Flake Sea Salt', 'Zero Trans Fat'],
    addons: [
      { label: 'Extra Flake Sea Salt', price: 0, checked: true },
      { label: 'Melted Cheddar Dip', price: 1.0, checked: false },
      { label: 'Roasted Garlic Aioli', price: 0.75, checked: false }
    ]
  },
  {
    id: 'spicy-peri-peri-fries',
    name: 'Spicy Peri-Peri Fries',
    category: 'fries',
    badge: 'Spicy',
    badgeClass: 'badge--red',
    price: 5.49,
    rating: '4.8',
    reviews: 240,
    prepTime: '8-12 min',
    calories: '410 kcal',
    emoji: '🌶️',
    image: null,
    shortDesc: "Smoky bird's eye chili, garlic & citrus zest dust.",
    fullDesc:
      "Our signature golden fries cranked up with a bold African bird's eye chili rub, smoked paprika, roasted garlic, and tangy lemon zest. Every fry is coated while piping hot so the spicy, smoky seasoning locks right into the crunch.",
    highlights: ["Bird's Eye Chili Rub", 'Smoked Paprika', 'Zesty Citrus Finish', 'Served Piping Hot'],
    addons: [
      { label: 'Extra Peri-Peri Dust', price: 0, checked: true },
      { label: 'Cooling Ranch Dip', price: 0.85, checked: false },
      { label: 'Crispy Jalapeños', price: 0.75, checked: true }
    ]
  },
  {
    id: 'truffle-parm-fries',
    name: 'Truffle Parm Fries',
    category: 'fries',
    badge: "Chef's Pick",
    badgeClass: 'badge--gold',
    price: 6.49,
    rating: '4.9',
    reviews: 185,
    prepTime: '10-12 min',
    calories: '460 kcal',
    emoji: '🧀',
    image: null,
    shortDesc: 'White truffle oil, aged parmesan & cracked pepper.',
    fullDesc:
      'Elevated street-food luxury. Crisp double-fried russets drizzled with aromatic white truffle oil, showered in 24-month aged Parmigiano-Reggiano, freshly cracked black pepper, and finely chopped parsley.',
    highlights: ['White Truffle Oil', '24-Month Aged Parmesan', 'Cracked Black Pepper', 'Fresh Parsley'],
    addons: [
      { label: 'Extra Aged Parmesan', price: 0.9, checked: false },
      { label: 'Truffle Mayo Dip', price: 1.25, checked: true },
      { label: 'Crispy Garlic Bits', price: 0.65, checked: false }
    ]
  },
  {
    id: 'classic-smash-hamburger',
    name: 'Classic Smash Hamburger',
    category: 'burger',
    badge: 'Popular',
    badgeClass: 'badge--amber',
    price: 7.49,
    rating: '4.9',
    reviews: 280,
    prepTime: '12-15 min',
    calories: '620 kcal',
    emoji: '🍔',
    image: 'item in menu/Hamburger.jfif',
    shortDesc: 'Melted cheddar, crisp lettuce, ripe tomato & toasted sesame bun.',
    fullDesc:
      'A seared, lacy-edged beef patty smashed on a blazing-hot griddle for maximum caramelization, layered with melted sharp cheddar, crisp green leaf lettuce, vine-ripened tomato, tangy dill pickles, red onion, and our house burger sauce inside a butter-toasted sesame brioche bun.',
    highlights: ['Seared Smash Patty', 'Sharp Melted Cheddar', 'Brioche Sesame Bun', 'House Burger Sauce'],
    addons: [
      { label: 'Extra Cheddar Slice', price: 0.95, checked: true },
      { label: 'Double Smash Patty', price: 2.5, checked: false },
      { label: 'Smoky Crispy Bacon', price: 1.5, checked: false }
    ]
  },
  {
    id: 'ice-cold-sparkling-cola',
    name: 'Ice-Cold Sparkling Cola',
    category: 'drink',
    badge: 'Chilled',
    badgeClass: 'badge--gold',
    price: 2.99,
    rating: '4.8',
    reviews: 195,
    prepTime: '2-3 min',
    calories: '140 kcal',
    emoji: '🥤',
    image: 'item in menu/download (9).jfif',
    shortDesc: 'Crisp fizzy cola poured over crystal-clear ice cubes.',
    fullDesc:
      'Ultra-refreshing sparkling craft cola served ice-cold in a frosted glass packed with crystal-clear ice cubes. Balanced caramel notes, crisp carbonation, and a subtle citrus lift crafted to pair with salty, crispy fries and rich burgers.',
    highlights: ['Frost-Chilled Glass', 'Crisp Carbonation', 'Pure Cane Sugar', 'Perfect Fry Pairing'],
    addons: [
      { label: 'Extra Ice Cubes', price: 0, checked: true },
      { label: 'Fresh Lemon Wedge', price: 0.25, checked: false },
      { label: 'Vanilla Cream Float', price: 1.1, checked: false }
    ]
  },
  {
    id: 'artisan-hot-cappuccino',
    name: 'Artisan Hot Cappuccino',
    category: 'coffee',
    badge: 'Fresh Brew',
    badgeClass: 'badge--amber',
    price: 4.29,
    rating: '4.9',
    reviews: 160,
    prepTime: '4-6 min',
    calories: '120 kcal',
    emoji: '☕',
    image: 'item in menu/Cappuccino.jfif',
    shortDesc: 'Velvety micro-foam espresso roasted from dark Arabica beans.',
    fullDesc:
      'Double-shot espresso pulled from freshly ground dark-roast Arabica beans, topped with silky steamed milk and rich, velvety micro-foam latte art. Smooth chocolatey undertones with a warm, aromatic finish.',
    highlights: ['100% Arabica Roast', 'Double Espresso Shot', 'Velvety Micro-Foam', 'Barista Latte Art'],
    addons: [
      { label: 'Extra Espresso Shot', price: 0.95, checked: false },
      { label: 'Oat Milk Upgrade', price: 0.75, checked: false },
      { label: 'Cinnamon & Cocoa Dust', price: 0, checked: true }
    ]
  }
];
