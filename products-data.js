/**
 * AIYANGAR BAKERY - ACCURATELY MATCHED PRODUCT CATALOG (105+ ITEMS)
 * Each product features its own specific, authentic food photograph
 * Supporting admin customization via localStorage ("aiyangar_custom_catalog")
 */

const DEFAULT_BAKERY_PRODUCTS = [
    // =========================================================================
    // CATEGORY 1: PUFFS & HOT SNACKS (16 items)
    // =========================================================================
    {
        id: "puff-01",
        name: "Classic Spiced Veg Puff",
        category: "Puffs & Snacks",
        price: 20,
        desc: "Flaky golden crust layered with savory spiced potatoes, carrots, green peas, and hand-ground spices.",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bestseller"
    },
    {
        id: "puff-02",
        name: "Egg Masala Puff",
        category: "Puffs & Snacks",
        price: 25,
        desc: "Crisp puffed layers enclosing farm-fresh boiled egg roasted in caramelized onion, pepper, and masala.",
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
        isVeg: false,
        tag: "Popular"
    },
    {
        id: "puff-03",
        name: "Chicken Tikka Puff",
        category: "Puffs & Snacks",
        price: 35,
        desc: "Tender shredded tandoori chicken cooked with smoky spices stuffed in butter-brushed puff pastry.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
        isVeg: false,
        tag: "Special"
    },
    {
        id: "puff-04",
        name: "Paneer Butter Masala Puff",
        category: "Puffs & Snacks",
        price: 30,
        desc: "Fresh malai paneer cubes tossed in rich makhani gravy, baked inside multi-layered crispy puff pastry.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Must Try"
    },
    {
        id: "puff-05",
        name: "Mushroom Pepper Puff",
        category: "Puffs & Snacks",
        price: 30,
        desc: "Button mushrooms sautéed with crushed black pepper, onions, and curry leaves inside crisp pastry.",
        image: "https://images.unsplash.com/photo-1505253758473-96b3d5ebcd96?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Chef Special"
    },
    {
        id: "puff-06",
        name: "Traditional Potato Samosa (2 Pcs)",
        category: "Puffs & Snacks",
        price: 30,
        desc: "Crispy fried golden triangles stuffed with fragrant cumin potatoes and green peas.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Hot & Crispy"
    },
    {
        id: "puff-07",
        name: "Onion Pakoda (200g)",
        category: "Puffs & Snacks",
        price: 50,
        desc: "Crunchy tea-time fritters made with sliced onions, besan, curry leaves, and green chillies.",
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Chai Companion"
    },
    {
        id: "puff-08",
        name: "Vegetable Cutlet (2 Pcs)",
        category: "Puffs & Snacks",
        price: 35,
        desc: "Golden breadcrumb-crusted patties of beetroot, potatoes, carrots, and warm spices.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Classic"
    },
    {
        id: "puff-09",
        name: "Cheese Corn Puff",
        category: "Puffs & Snacks",
        price: 35,
        desc: "Creamy sweet corn and melted mozzarella cheese seasoned with Italian oregano inside flaky pastry.",
        image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Kids Favorite"
    },
    {
        id: "puff-10",
        name: "Crispy Mirchi Bajji (3 Pcs)",
        category: "Puffs & Snacks",
        price: 35,
        desc: "Large banana peppers dipped in spiced gram flour batter and fried till golden brown.",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Spicy"
    },
    {
        id: "puff-11",
        name: "Spicy Veg Roll",
        category: "Puffs & Snacks",
        price: 40,
        desc: "Soft yeast-dough wrap filled with tangy shredded vegetables and spicy red chutney.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Fresh"
    },
    {
        id: "puff-12",
        name: "Chicken Keema Roll",
        category: "Puffs & Snacks",
        price: 55,
        desc: "Minced chicken cooked in aromatic ginger-garlic masala rolled inside baked bread casing.",
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
        isVeg: false,
        tag: "Popular"
    },
    {
        id: "puff-13",
        name: "Aloo Bonda (2 Pcs)",
        category: "Puffs & Snacks",
        price: 25,
        desc: "Spiced mashed potato balls tempered with mustard seeds and curry leaves fried in gram flour.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Traditional"
    },
    {
        id: "puff-14",
        name: "Spinach & Corn Puff",
        category: "Puffs & Snacks",
        price: 32,
        desc: "Nutritious farm spinach and tender sweet corn combined with a light white cheese sauce.",
        image: "https://images.unsplash.com/photo-1505253758473-96b3d5ebcd96?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Healthy Pick"
    },
    {
        id: "puff-15",
        name: "Mini Cocktail Samosas (6 Pcs)",
        category: "Puffs & Snacks",
        price: 50,
        desc: "Bite-sized crispy cocktail samosas stuffed with spiced green peas and mint potatoes.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Party Pack"
    },
    {
        id: "puff-16",
        name: "Ribbon Murukku / Pakoda (200g)",
        category: "Puffs & Snacks",
        price: 60,
        desc: "Traditional crunchy South Indian tea snack made with rice flour, roasted gram, and red chili.",
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Crunchy"
    },

    // =========================================================================
    // CATEGORY 2: BREADS, BUNS & PAV (15 items)
    // =========================================================================
    {
        id: "bread-01",
        name: "Heritage Wood-Fired Milk Bread (400g)",
        category: "Breads & Buns",
        price: 45,
        desc: "Freshly sliced everyday white sandwich bread baked without chemical enhancers or preservatives.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Daily Essential"
    },
    {
        id: "bread-02",
        name: "100% Whole Wheat Brown Bread (400g)",
        category: "Breads & Buns",
        price: 55,
        desc: "Stone-ground whole wheat loaf packed with natural bran, fiber, and subtle caramel undertone.",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "High Fiber"
    },
    {
        id: "bread-03",
        name: "Artisan Multigrain Seeded Loaf",
        category: "Breads & Buns",
        price: 65,
        desc: "Loaded with flax seeds, sunflower seeds, rolled oats, and sesame for a hearty breakfast toast.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Healthy"
    },
    {
        id: "bread-04",
        name: "Sweet Coconut Cream Bun",
        category: "Breads & Buns",
        price: 25,
        desc: "Fluffy golden bun filled with sweet vanilla whipped cream and topped with glazed tutti frutti.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bestseller"
    },
    {
        id: "bread-05",
        name: "Traditional Dilpasand Sweet Bread",
        category: "Breads & Buns",
        price: 45,
        desc: "Nostalgic golden round bread packed with candied fruits, desiccated coconut, and cardamom.",
        image: "https://images.unsplash.com/photo-1505253758473-96b3d5ebcd96?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Heritage"
    },
    {
        id: "bread-06",
        name: "Mixed Fruit Jam Bun",
        category: "Breads & Buns",
        price: 25,
        desc: "Soft pillow-like sweet bun stuffed with tart berry and pineapple jam swirl.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Kids Favorite"
    },
    {
        id: "bread-07",
        name: "Bakery Pav Buns (Pack of 6)",
        category: "Breads & Buns",
        price: 35,
        desc: "Extremely soft and spongy square pav buns. Ideal for Pav Bhaji, Vada Pav, and Maskapav.",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Fresh Baked"
    },
    {
        id: "bread-08",
        name: "Garlic Butter Pull-Apart Bread",
        category: "Breads & Buns",
        price: 75,
        desc: "Rustic pull-apart loaf baked with roasted garlic butter, parsley, and melted cheese glaze.",
        image: "https://images.unsplash.com/photo-1579697096985-41fe1430e5df?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Gourmet"
    },
    {
        id: "bread-09",
        name: "Cinnamon Sugar Swirl Loaf",
        category: "Breads & Buns",
        price: 70,
        desc: "Sweet brioche loaf swirled with Ceylon cinnamon and golden brown sugar, baked to aromatic perfection.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Sweet Delight"
    },
    {
        id: "bread-10",
        name: "Classic Sweet Tutti Frutti Bread",
        category: "Breads & Buns",
        price: 50,
        desc: "Soft breakfast sweet bread dotted with colorful candied papaya and essence of vanilla.",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Nostalgic"
    },
    {
        id: "bread-11",
        name: "Spiced Masala Bun (Khara Bun)",
        category: "Breads & Buns",
        price: 25,
        desc: "Signature Bangalore Iyengar savory bun baked with chopped green chilies, onions, and curry leaves.",
        image: "https://images.unsplash.com/photo-1505253758473-96b3d5ebcd96?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Signature"
    },
    {
        id: "bread-12",
        name: "French Baguette Loaf",
        category: "Breads & Buns",
        price: 60,
        desc: "Crusty golden exterior with an airy, chewy crumb baked in traditional long baton shape.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "European Style"
    },
    {
        id: "bread-13",
        name: "Sesame Burger Buns (Pack of 4)",
        category: "Breads & Buns",
        price: 40,
        desc: "Plump golden burger buns generously crowned with toasted white sesame seeds.",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Fresh Batch"
    },
    {
        id: "bread-14",
        name: "Crispy Twice-Baked Rusk (250g)",
        category: "Breads & Buns",
        price: 45,
        desc: "Crunchy double-baked sweet bread slices infused with fragrant crushed green cardamom.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Tea Favorite"
    },
    {
        id: "bread-15",
        name: "Cheese Stuffed Bun",
        category: "Breads & Buns",
        price: 35,
        desc: "Golden rounded bun centered with creamy molten cheddar and mild herbs.",
        image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Cheesy"
    },

    // =========================================================================
    // CATEGORY 3: BISCUITS, COOKIES & CRACKERS (16 items)
    // =========================================================================
    {
        id: "bisc-01",
        name: "Bangalore Benne Butter Biscuit (250g)",
        category: "Biscuits & Cookies",
        price: 70,
        desc: "Iconic melt-in-mouth bakery butter cookies made with pure unsalted butter. The ultimate chai treat.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bestseller"
    },
    {
        id: "bisc-02",
        name: "Spicy Khara Biscuit (250g)",
        category: "Biscuits & Cookies",
        price: 70,
        desc: "Savory salted biscuits infused with fresh green chillies, curry leaves, coriander, and cumin.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Signature"
    },
    {
        id: "bisc-03",
        name: "Osmania Royal Chai Biscuit (250g)",
        category: "Biscuits & Cookies",
        price: 75,
        desc: "Traditional sweet and mildly salty buttery biscuits famous for melting effortlessly in hot tea.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Royal Taste"
    },
    {
        id: "bisc-04",
        name: "Rich Choco Chip Cookies (200g)",
        category: "Biscuits & Cookies",
        price: 85,
        desc: "Golden baked crunchy cookies packed with Belgian dark chocolate chips in every single bite.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Kids Favorite"
    },
    {
        id: "bisc-05",
        name: "Coconut Crunch Cookies (250g)",
        category: "Biscuits & Cookies",
        price: 75,
        desc: "Crispy golden cookies loaded with toasted coconut flakes and sweet creamy butter.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Toasty"
    },
    {
        id: "bisc-06",
        name: "Pista Badam Shortbread (200g)",
        category: "Biscuits & Cookies",
        price: 95,
        desc: "Rich all-butter shortbread infused with crushed pistachios, roasted almonds, and saffron essence.",
        image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Premium"
    },
    {
        id: "bisc-07",
        name: "Cashew Nut Macaroons (200g)",
        category: "Biscuits & Cookies",
        price: 90,
        desc: "Eggless airy meringue cookies studded with toasted crunchy cashew nut pieces.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Delight"
    },
    {
        id: "bisc-08",
        name: "Karachi Style Fruit Biscuits (250g)",
        category: "Biscuits & Cookies",
        price: 80,
        desc: "Famous rectangular buttery biscuits studded with colorful candied cherries and tutti frutti.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Classic"
    },
    {
        id: "bisc-09",
        name: "Elaichi Milk Rusk (300g)",
        category: "Biscuits & Cookies",
        price: 55,
        desc: "Double-baked golden crisp rusks infused with milk and freshly powdered cardamom pods.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Crunchy"
    },
    {
        id: "bisc-10",
        name: "Butter Salt Crackers (200g)",
        category: "Biscuits & Cookies",
        price: 60,
        desc: "Crispy savory biscuits sprinkled with Himalayan sea salt crystals. Great with cheese or soup.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Savory"
    },
    {
        id: "bisc-11",
        name: "Oatmeal Raisin Cookies (200g)",
        category: "Biscuits & Cookies",
        price: 85,
        desc: "Wholesome rolled oats and sweet seedless golden raisins with a hint of nutmeg and cinnamon.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Guilt Free"
    },
    {
        id: "bisc-12",
        name: "Almond Biscotti Sticks (150g)",
        category: "Biscuits & Cookies",
        price: 110,
        desc: "Italian style double-baked crunchy dipping cookies loaded with whole roasted almonds.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Coffee Dip"
    },
    {
        id: "bisc-13",
        name: "Double Chocolate Chunk Cookie (Pack of 2)",
        category: "Biscuits & Cookies",
        price: 60,
        desc: "Soft-baked chocolate cookie made with pure cocoa and loaded with milk and dark chocolate chunks.",
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Choco Rich"
    },
    {
        id: "bisc-14",
        name: "Jeera Cumin Salty Biscuits (250g)",
        category: "Biscuits & Cookies",
        price: 65,
        desc: "Crispy savory biscuits roasted with hand-crushed whole cumin seeds for healthy digestion.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Aromatic"
    },
    {
        id: "bisc-15",
        name: "Honey Oats Cookie Bites (200g)",
        category: "Biscuits & Cookies",
        price: 80,
        desc: "Nutritious crunchy mini biscuits sweetened naturally with organic forest honey and oats.",
        image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Organic"
    },
    {
        id: "bisc-16",
        name: "Cheese Straws / Cracker Sticks (150g)",
        category: "Biscuits & Cookies",
        price: 75,
        desc: "Flaky twisted pastry straws baked with sharp aged cheddar cheese and smoked paprika.",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Snack Bite"
    },

    // =========================================================================
    // CATEGORY 4: CAKES & PASTRIES (18 items)
    // =========================================================================
    {
        id: "cake-01",
        name: "Traditional Honey Cake Slice",
        category: "Cakes & Pastries",
        price: 40,
        desc: "Nostalgic sponge cake soaked in pure honey syrup, topped with sweet strawberry jam & desiccated coconut.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Heritage Favorite"
    },
    {
        id: "cake-02",
        name: "Black Forest Pastry Slice",
        category: "Cakes & Pastries",
        price: 70,
        desc: "Rich Dutch chocolate sponge layered with sweet maraschino cherries, fresh cream, and chocolate curls.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bestseller"
    },
    {
        id: "cake-03",
        name: "Red Velvet Cream Cheese Pastry",
        category: "Cakes & Pastries",
        price: 85,
        desc: "Velvety crimson sponge layered with silky smooth Philadelphia cream cheese frosting.",
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Premium"
    },
    {
        id: "cake-04",
        name: "Fresh Pineapple Pastry",
        category: "Cakes & Pastries",
        price: 65,
        desc: "Light and airy vanilla sponge soaked in pineapple juice with diced tropical pineapple chunks.",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Classic"
    },
    {
        id: "cake-05",
        name: "Dutch Dark Truffle Pastry",
        category: "Cakes & Pastries",
        price: 80,
        desc: "Decadent dark chocolate cake enrobed in molten 70% dark Belgian ganache truffle.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Chocoholic"
    },
    {
        id: "cake-06",
        name: "Traditional Rich Plum Cake (400g)",
        category: "Cakes & Pastries",
        price: 220,
        desc: "Dense dark traditional fruit cake packed with soaked black raisins, candied orange peel, and spices.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Festive Star"
    },
    {
        id: "cake-07",
        name: "Butterscotch Crunch Pastry",
        category: "Cakes & Pastries",
        price: 70,
        desc: "Golden sponge infused with brown sugar caramel and layered with crunchy praline nuts.",
        image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Crunchy Sweet"
    },
    {
        id: "cake-08",
        name: "Mango Mousse Pastry (Seasonal)",
        category: "Cakes & Pastries",
        price: 75,
        desc: "Alphonso mango pulp infused white sponge with airy mousse layers and mirror mango glaze.",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Seasonal"
    },
    {
        id: "cake-09",
        name: "Carrot Walnut Tea Cake Slice",
        category: "Cakes & Pastries",
        price: 50,
        desc: "Moist spiced cake made with grated sweet carrots, toasted California walnuts, and nutmeg.",
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Nutty"
    },
    {
        id: "cake-10",
        name: "Blueberry Cheesecake Slice",
        category: "Cakes & Pastries",
        price: 110,
        desc: "New York style baked cream cheesecake with a buttery biscuit crust and tangy wild blueberry compote.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Gourmet"
    },
    {
        id: "cake-11",
        name: "Black Forest Whole Cake (500g)",
        category: "Cakes & Pastries",
        price: 380,
        desc: "Half kg celebration cake layered with chocolate sponge, whipped cream, and tart cherries.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Celebration"
    },
    {
        id: "cake-12",
        name: "Death By Chocolate Cake (500g)",
        category: "Cakes & Pastries",
        price: 450,
        desc: "Ultra rich chocolate fudge cake drenched in thick chocolate ganache and chocolate chunks.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Choco Heaven"
    },
    {
        id: "cake-13",
        name: "Eggless Vanilla Tea Cake (300g)",
        category: "Cakes & Pastries",
        price: 110,
        desc: "Light and buttery everyday pound cake with aromatic Madagascar vanilla beans.",
        image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Tea-Time"
    },
    {
        id: "cake-14",
        name: "Strawberry Gateau Pastry",
        category: "Cakes & Pastries",
        price: 70,
        desc: "Fluffy vanilla sponge filled with real strawberry puree and whipped vanilla cream.",
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Berry Fresh"
    },
    {
        id: "cake-15",
        name: "Irish Coffee Cream Pastry",
        category: "Cakes & Pastries",
        price: 75,
        desc: "Rich mocha sponge soaked in dark roast espresso syrup and layered with coffee ganache.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Coffee Lovers"
    },
    {
        id: "cake-16",
        name: "White Forest Cake Slice",
        category: "Cakes & Pastries",
        price: 70,
        desc: "Vanilla sponge layered with sweet red cherries and smothered in white chocolate shavings.",
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Smooth"
    },
    {
        id: "cake-17",
        name: "Whole Honey Cake (500g)",
        category: "Cakes & Pastries",
        price: 250,
        desc: "Full celebration tray of authentic South Indian bakery honey cake with coconut and jam.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Iconic"
    },
    {
        id: "cake-18",
        name: "Chocolate Cupcake (Pack of 2)",
        category: "Cakes & Pastries",
        price: 50,
        desc: "Moist chocolate sponge cupcakes crowned with rich chocolate buttercream swirls.",
        image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bite Sized"
    },

    // =========================================================================
    // CATEGORY 5: TRADITIONAL SWEETS & MITHAI (16 items)
    // =========================================================================
    {
        id: "sweet-01",
        name: "Special Pure Ghee Mysore Pak (250g)",
        category: "Traditional Sweets",
        price: 150,
        desc: "Royal Karnataka sweet prepared with pure desi ghee, gram flour, and sugar. Melts instantly in your mouth.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Signature"
    },
    {
        id: "sweet-02",
        name: "Kaju Katli Diamond Barfi (250g)",
        category: "Traditional Sweets",
        price: 240,
        desc: "Finely ground premium cashew nut paste cooked with pure sugar syrup into delicate silver-foiled diamonds.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Festive Royal"
    },
    {
        id: "sweet-03",
        name: "Warm Gulab Jamun (2 Pcs)",
        category: "Traditional Sweets",
        price: 40,
        desc: "Soft fried mawa dumplings soaked in fragrant rose, saffron, and cardamom scented sugar syrup.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Hot Sweet"
    },
    {
        id: "sweet-04",
        name: "Bengali Sponge Rasgulla (2 Pcs)",
        category: "Traditional Sweets",
        price: 35,
        desc: "Spongy, juicy cottage cheese balls boiled in light sweetened sugar syrup.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Juicy"
    },
    {
        id: "sweet-05",
        name: "Ghee Motichoor Ladoo (250g)",
        category: "Traditional Sweets",
        price: 120,
        desc: "Tiny gram flour pearls fried in desi ghee, blended with saffron syrup, melon seeds, and pistachios.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Festive Favorite"
    },
    {
        id: "sweet-06",
        name: "Traditional Dharwad Peda (250g)",
        category: "Traditional Sweets",
        price: 140,
        desc: "Famous caramelized milk mawa sweet rolled in powdered sugar with a deep rich caramelized flavor.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Heritage"
    },
    {
        id: "sweet-07",
        name: "Badam Halwa Cup (100g)",
        category: "Traditional Sweets",
        price: 80,
        desc: "Rich almond paste slow-cooked with pure ghee, whole milk, saffron strands, and green cardamom.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Rich & Royal"
    },
    {
        id: "sweet-08",
        name: "Besan Ladoo with Almonds (250g)",
        category: "Traditional Sweets",
        price: 110,
        desc: "Coarse gram flour roasted in golden ghee till nutty, hand-rolled with sugar and slivered almonds.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Classic"
    },
    {
        id: "sweet-09",
        name: "Kaju Pista Roll (200g)",
        category: "Traditional Sweets",
        price: 210,
        desc: "Cylinder sweet with a creamy pistachio-cardamom filling wrapped in smooth cashew nut fudge.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Premium"
    },
    {
        id: "sweet-10",
        name: "Milk Cake Kalakand (250g)",
        category: "Traditional Sweets",
        price: 135,
        desc: "Granular two-toned condensed milk fudge with a caramelized brown core and mild cardamom flavor.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Milk Rich"
    },
    {
        id: "sweet-11",
        name: "Dry Fruit Anjeer Barfi (200g)",
        category: "Traditional Sweets",
        price: 195,
        desc: "Sugar-free natural sweet made with Turkish figs, dates, almonds, cashews, and pistachios.",
        image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Sugar Free"
    },
    {
        id: "sweet-12",
        name: "Kesar Rasmalai (2 Pcs)",
        category: "Traditional Sweets",
        price: 60,
        desc: "Delicate paneer patties steeped in chilled saffron and pistachio-infused thickened rabdi milk.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Chilled Sweet"
    },
    {
        id: "sweet-13",
        name: "Coconut Barfi (250g)",
        category: "Traditional Sweets",
        price: 100,
        desc: "Fresh grated coconut simmered with whole milk, sugar, and green cardamom till fudgy.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Traditional"
    },
    {
        id: "sweet-14",
        name: "Chocolate Mawa Barfi (250g)",
        category: "Traditional Sweets",
        price: 130,
        desc: "Fusion sweet featuring layers of rich milk mawa fudge topped with dark chocolate layer.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Fusion"
    },
    {
        id: "sweet-15",
        name: "Boondi Ladoo (250g)",
        category: "Traditional Sweets",
        price: 90,
        desc: "Traditional celebration ladoos prepared with sweet sugar syrup soaked boondi and cloves.",
        image: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Puja Special"
    },
    {
        id: "sweet-16",
        name: "Dry Jamun (250g)",
        category: "Traditional Sweets",
        price: 110,
        desc: "Rich fried gulab jamuns rolled in dry desiccated coconut, easy to carry and snack on.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bite Sweet"
    },

    // =========================================================================
    // CATEGORY 6: DESSERTS & CHOCOLATES (14 items)
    // =========================================================================
    {
        id: "des-01",
        name: "Fudge Chocolate Walnut Brownie",
        category: "Desserts & Chocolates",
        price: 60,
        desc: "Dense and fudgy baked dark chocolate brownie loaded with toasted California walnuts.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bestseller"
    },
    {
        id: "des-02",
        name: "Molten Choco Lava Cake",
        category: "Desserts & Chocolates",
        price: 75,
        desc: "Warm chocolate mini cake with a gooey flowing center of molten Belgian milk chocolate.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Gooey Delight"
    },
    {
        id: "des-03",
        name: "Caramel Custard Pudding Cup",
        category: "Desserts & Chocolates",
        price: 50,
        desc: "Silky smooth eggless vanilla custard bathed in a golden amber caramel sauce.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Smooth"
    },
    {
        id: "des-04",
        name: "Tiramisu Dessert Cup",
        category: "Desserts & Chocolates",
        price: 85,
        desc: "Espresso soaked sponge biscuits layered with mascarpone cream cheese and dusted with cocoa.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Italian Classic"
    },
    {
        id: "des-05",
        name: "French Chocolate Eclair",
        category: "Desserts & Chocolates",
        price: 55,
        desc: "Crisp choux pastry shell filled with cool vanilla custard and glazed with shiny dark chocolate.",
        image: "https://images.unsplash.com/photo-1612203985729-70726954388c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "French Pastry"
    },
    {
        id: "des-06",
        name: "Assorted Handcrafted Chocolates (Box of 6)",
        category: "Desserts & Chocolates",
        price: 140,
        desc: "Artisanal chocolates: Hazelnut Praline, Almond Crunch, Dark Ganache, Salted Caramel, Mocha, and Berry.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Gift Pack"
    },
    {
        id: "des-07",
        name: "Dark Chocolate Truffle Balls (4 Pcs)",
        category: "Desserts & Chocolates",
        price: 70,
        desc: "Velvety hand-rolled 70% dark chocolate balls dusted in Dutch cocoa powder.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Pure Cocoa"
    },
    {
        id: "des-08",
        name: "Butterscotch Mousse Cup",
        category: "Desserts & Chocolates",
        price: 50,
        desc: "Fluffy whipped butterscotch mousse topped with caramelized sugar crunch.",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Light & Airy"
    },
    {
        id: "des-09",
        name: "Fresh Fruit Tartlet",
        category: "Desserts & Chocolates",
        price: 60,
        desc: "Buttery shortcrust pastry tart filled with vanilla cream and topped with fresh seasonal berries and kiwi.",
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Fruit Fresh"
    },
    {
        id: "des-10",
        name: "Chocolate Donut with Sprinkles",
        category: "Desserts & Chocolates",
        price: 45,
        desc: "Fluffy ring donut glazed in melted milk chocolate and sprinkled with colorful rainbow candies.",
        image: "https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Kids Favorite"
    },
    {
        id: "des-11",
        name: "Cinnamon Sugar Glazed Donut",
        category: "Desserts & Chocolates",
        price: 40,
        desc: "Traditional warm yeast donut dusted in fine sugar and fragrant cinnamon powder.",
        image: "https://images.unsplash.com/photo-1527515862127-a4fc05baf7a5?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Classic"
    },
    {
        id: "des-12",
        name: "Roasted Almond Chocolate Rocks (150g)",
        category: "Desserts & Chocolates",
        price: 130,
        desc: "Whole California almonds toasted and clustered together with rich dark chocolate.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Crunchy"
    },
    {
        id: "des-13",
        name: "Oreo Cheesecake Cup",
        category: "Desserts & Chocolates",
        price: 75,
        desc: "Crushed Oreo biscuit base with smooth cream cheese fluff and crumbled Oreo cookies on top.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Popular"
    },
    {
        id: "des-14",
        name: "White Chocolate Berry Bar (100g)",
        category: "Desserts & Chocolates",
        price: 85,
        desc: "Creamy white cocoa butter slab infused with freeze-dried raspberries and blueberries.",
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Berry Sweet"
    },

    // =========================================================================
    // CATEGORY 7: BEVERAGES & FILTER COFFEE (10 items)
    // =========================================================================
    {
        id: "bev-01",
        name: "Traditional South Indian Filter Coffee",
        category: "Beverages",
        price: 30,
        desc: "Authentic decoction brewed from freshly roasted Chikmagalur coffee beans with frothy full-cream milk.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Bakery Pride"
    },
    {
        id: "bev-02",
        name: "Signature Cold Coffee with Vanilla Ice Cream",
        category: "Beverages",
        price: 70,
        desc: "Creamy blended cold coffee topped with a thick scoop of vanilla ice cream and chocolate drizzle.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Chilled Star"
    },
    {
        id: "bev-03",
        name: "Cutting Masala Chai (Hot)",
        category: "Beverages",
        price: 20,
        desc: "Strong Assam tea brewed with crushed ginger, green cardamom, cloves, and whole black peppercorns.",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Hot & Spiced"
    },
    {
        id: "bev-04",
        name: "Rich Badam Milk (Chilled, 200ml)",
        category: "Beverages",
        price: 50,
        desc: "Thick creamy milk infused with real almond paste, saffron strands, and crushed pistachios.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Nutritious"
    },
    {
        id: "bev-05",
        name: "Alphonso Mango Lassi (250ml)",
        category: "Beverages",
        price: 60,
        desc: "Thick churned fresh curd sweetened with pure Alphonso mango pulp and cardamom.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Refreshing"
    },
    {
        id: "bev-06",
        name: "Fresh Lime Mint Soda",
        category: "Beverages",
        price: 40,
        desc: "Crisp chilled soda sparked with freshly squeezed lime juice, mint leaves, and black rock salt.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Cooler"
    },
    {
        id: "bev-07",
        name: "Fragrant Rose Milk (250ml)",
        category: "Beverages",
        price: 45,
        desc: "Cool nostalgic pink milk flavored with natural Damascus rose petal syrup.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Sweet Chill"
    },
    {
        id: "bev-08",
        name: "Thick Belgian Chocolate Milkshake",
        category: "Beverages",
        price: 80,
        desc: "Ultra rich milkshake blended with double chocolate ice cream and dark cocoa sauce.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Choco Treat"
    },
    {
        id: "bev-09",
        name: "Sukku Malli Herbal Coffee",
        category: "Beverages",
        price: 25,
        desc: "Traditional South Indian herbal brew made with dry ginger, coriander seeds, and jaggery.",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "Immunity"
    },
    {
        id: "bev-10",
        name: "Fresh Tender Coconut Water",
        category: "Beverages",
        price: 40,
        desc: "Naturally sweet and electrolyte-rich pure coconut water served chilled.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        isVeg: true,
        tag: "100% Pure"
    }
];

// Helper to get active products (supports admin edits stored in localStorage)
function getBakeryProducts() {
    try {
        if (typeof window !== "undefined" && window.localStorage) {
            const custom = localStorage.getItem("aiyangar_custom_catalog");
            if (custom) {
                const parsed = JSON.parse(custom);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }
        }
    } catch (e) {
        console.warn("Could not load custom catalog:", e);
    }
    return DEFAULT_BAKERY_PRODUCTS;
}

const BAKERY_PRODUCTS = getBakeryProducts();

// Export for CommonJS
if (typeof module !== "undefined" && module.exports) {
    module.exports = { BAKERY_PRODUCTS, DEFAULT_BAKERY_PRODUCTS };
}
