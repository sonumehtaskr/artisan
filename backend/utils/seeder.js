// utils/seeder.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load models
const User = require('../models/User');
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');
const Category = require('../models/Category');

dotenv.config();

// Sample data
const categories = [
  { name: 'Pottery', slug: 'pottery', description: 'Handcrafted clay pottery and ceramics' },
  { name: 'Textiles', slug: 'textiles', description: 'Hand-woven fabrics and textiles' },
  { name: 'Jewelry', slug: 'jewelry', description: 'Handmade jewelry and accessories' },
  { name: 'Woodwork', slug: 'woodwork', description: 'Carved and crafted wooden items' },
  { name: 'Metalwork', slug: 'metalwork', description: 'Forged and crafted metal items' },
  { name: 'Paintings', slug: 'paintings', description: 'Traditional and contemporary art' },
];

const artisansData = [
  {
    email: 'priya.pottery@artisan.com',
    password: 'password123',
    fullName: 'Priya Sharma',
    phone: '9876543210',
    role: 'artisan',
    artisan: {
      brandName: 'Priya Pottery Studio',
      story: `I learned pottery from my grandmother in a small village in Rajasthan. For 15 years, I've been creating traditional terracotta pieces using ancient techniques passed down through generations. Each piece tells a story of our rich cultural heritage and the timeless art of clay molding.`,
      craftType: 'Pottery',
      location: { city: 'Jaipur', state: 'Rajasthan', country: 'India' },
      verified: true,
    }
  },
  {
    email: 'amit.weaving@artisan.com',
    password: 'password123',
    fullName: 'Amit Kumar',
    phone: '9876543211',
    role: 'artisan',
    artisan: {
      brandName: 'Amit Handloom',
      story: `Growing up in Varanasi, I witnessed the magic of Banarasi weaving. My family has been in this craft for four generations. I specialize in hand-woven silk and cotton fabrics, preserving the traditional art while adding contemporary designs.`,
      craftType: 'Weaving',
      location: { city: 'Varanasi', state: 'Uttar Pradesh', country: 'India' },
      verified: true,
    }
  },
  {
    email: 'lakshmi.jewelry@artisan.com',
    password: 'password123',
    fullName: 'Lakshmi Devi',
    phone: '9876543212',
    role: 'artisan',
    artisan: {
      brandName: 'Lakshmi Silver Crafts',
      story: `I create traditional temple jewelry using techniques from South India. Each piece is handcrafted with sterling silver and adorned with semi-precious stones. My designs are inspired by ancient temple architecture and traditional motifs.`,
      craftType: 'Jewelry Making',
      location: { city: 'Chennai', state: 'Tamil Nadu', country: 'India' },
      verified: true,
    }
  },
  {
    email: 'rajesh.wood@artisan.com',
    password: 'password123',
    fullName: 'Rajesh Patel',
    phone: '9876543213',
    role: 'artisan',
    artisan: {
      brandName: 'Rajesh Woodworks',
      story: `From the forests of Gujarat, I bring you handcrafted wooden items. I specialize in traditional carved furniture and decorative pieces. Each creation celebrates the natural beauty of wood and traditional carving techniques.`,
      craftType: 'Woodcarving',
      location: { city: 'Ahmedabad', state: 'Gujarat', country: 'India' },
      verified: true,
    }
  },
];

const productsData = [
  // Pottery products
  {
    artisanEmail: 'priya.pottery@artisan.com',
    categorySlug: 'pottery',
    name: 'Handcrafted Terracotta Vase',
    description: 'Beautiful handmade terracotta vase with intricate traditional patterns. Perfect for home decor.',
    craftStory: 'This vase is crafted using clay from the banks of River Ganga. The intricate patterns are hand-carved before firing in a traditional kiln at 1000°C. The natural terracotta color comes from the pure clay without any artificial colors.',
    price: 899,
    stockQuantity: 15,
    primaryMaterial: 'Terracotta Clay',
    dimensions: '12" height x 6" diameter',
    weight: 1.5,
    isCustomizable: true,
    productionTimeDays: 7,
    images: [
      { url: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  {
    artisanEmail: 'priya.pottery@artisan.com',
    categorySlug: 'pottery',
    name: 'Clay Water Pot Set',
    description: 'Traditional clay water pots (Matka) that keep water naturally cool. Set of 2 pots.',
    craftStory: 'These water pots are made using the coiling technique, an ancient method where clay coils are stacked and smoothed. The porous nature of terracotta keeps water cool naturally - a sustainable alternative to refrigeration.',
    price: 1299,
    stockQuantity: 20,
    primaryMaterial: 'Terracotta Clay',
    dimensions: '10" height each',
    weight: 3.0,
    isCustomizable: false,
    productionTimeDays: 5,
    images: [
      { url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  // Textile products
  {
    artisanEmail: 'amit.weaving@artisan.com',
    categorySlug: 'textiles',
    name: 'Pure Silk Banarasi Saree',
    description: 'Luxurious handwoven Banarasi silk saree with gold zari work. A timeless piece of art.',
    craftStory: 'This saree takes 15-20 days to weave on a traditional handloom. The gold zari patterns are inspired by Mughal architecture. Each saree has over 5000 threads and requires immense skill and patience.',
    price: 15999,
    stockQuantity: 8,
    primaryMaterial: 'Pure Silk',
    dimensions: '6 yards',
    weight: 0.8,
    isCustomizable: true,
    productionTimeDays: 21,
    images: [
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  {
    artisanEmail: 'amit.weaving@artisan.com',
    categorySlug: 'textiles',
    name: 'Handwoven Cotton Durrie',
    description: 'Traditional hand-woven cotton carpet with geometric patterns. Perfect for living rooms.',
    craftStory: 'Woven on a pit loom, this durrie uses natural cotton threads. The geometric patterns represent traditional Indian motifs. The weaving technique has been passed down through generations in my family.',
    price: 2499,
    stockQuantity: 12,
    primaryMaterial: 'Pure Cotton',
    dimensions: '5ft x 7ft',
    weight: 2.5,
    isCustomizable: true,
    productionTimeDays: 10,
    images: [
      { url: 'https://images.unsplash.com/photo-1600166898405-da9535204843?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  // Jewelry products
  {
    artisanEmail: 'lakshmi.jewelry@artisan.com',
    categorySlug: 'jewelry',
    name: 'Temple Silver Necklace',
    description: 'Handcrafted silver necklace with traditional temple design and ruby stones.',
    craftStory: 'This necklace features the traditional temple jewelry design of South India. Each motif is hand-carved from sterling silver and embellished with natural ruby stones. The design is inspired by ancient temple architecture.',
    price: 8999,
    stockQuantity: 6,
    primaryMaterial: 'Sterling Silver',
    dimensions: '16 inches',
    weight: 0.15,
    isCustomizable: true,
    productionTimeDays: 14,
    images: [
      { url: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  {
    artisanEmail: 'lakshmi.jewelry@artisan.com',
    categorySlug: 'jewelry',
    name: 'Silver Jhumka Earrings',
    description: 'Traditional silver jhumka earrings with intricate design and pearl drops.',
    craftStory: 'These jhumkas are crafted using the traditional granulation technique where tiny silver beads are fused to create patterns. The pearl drops add elegance to the traditional design.',
    price: 1999,
    stockQuantity: 20,
    primaryMaterial: 'Sterling Silver & Pearls',
    dimensions: '2 inches length',
    weight: 0.025,
    isCustomizable: false,
    productionTimeDays: 7,
    images: [
      { url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  // Woodwork products
  {
    artisanEmail: 'rajesh.wood@artisan.com',
    categorySlug: 'woodwork',
    name: 'Carved Wooden Wall Panel',
    description: 'Intricately carved wooden wall panel with traditional Indian motifs.',
    craftStory: 'This panel is carved from seasoned sheesham wood using traditional chisels. The design features peacocks and floral patterns - symbols of prosperity. Each carving is done by hand, making every piece unique.',
    price: 4999,
    stockQuantity: 10,
    primaryMaterial: 'Sheesham Wood',
    dimensions: '24" x 18"',
    weight: 3.5,
    isCustomizable: true,
    productionTimeDays: 15,
    images: [
      { url: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
  {
    artisanEmail: 'rajesh.wood@artisan.com',
    categorySlug: 'woodwork',
    name: 'Wooden Jewelry Box',
    description: 'Handcrafted wooden jewelry box with brass inlay work and velvet interior.',
    craftStory: 'Made from rosewood with intricate brass inlay work. The technique involves cutting grooves in wood and filling them with brass wire to create patterns. The interior is lined with soft velvet.',
    price: 2799,
    stockQuantity: 15,
    primaryMaterial: 'Rosewood & Brass',
    dimensions: '10" x 6" x 4"',
    weight: 1.2,
    isCustomizable: true,
    productionTimeDays: 10,
    images: [
      { url: 'https://images.unsplash.com/photo-1565374879878-2ce6638b3da5?w=500', isPrimary: true, displayOrder: 0 }
    ]
  },
];

// Create customer account
const customerData = {
  email: 'customer@test.com',
  password: 'password123',
  fullName: 'Test Customer',
  phone: '9999999999',
  role: 'customer',
};

// Connect to DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Seed function
const seedData = async () => {
  try {
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Artisan.deleteMany({});
    await Product.deleteMany({});
    await Category.deleteMany({});
    
    console.log('📂 Creating categories...');
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories`);

    console.log('👨‍🎨 Creating artisans...');
    const artisanMap = {};
    
    for (const artisanData of artisansData) {
      // Create user
      const hashedPassword = await bcrypt.hash(artisanData.password, 10);
      const user = await User.create({
        email: artisanData.email,
        password: hashedPassword,
        fullName: artisanData.fullName,
        phone: artisanData.phone,
        role: artisanData.role,
      });

      // Create artisan profile
      const artisan = await Artisan.create({
        userId: user._id,
        ...artisanData.artisan,
      });

      artisanMap[artisanData.email] = artisan._id;
      console.log(`  ✅ Created artisan: ${artisanData.artisan.brandName}`);
    }

    console.log('📦 Creating products...');
    let productCount = 0;
    
    for (const productData of productsData) {
      const artisanId = artisanMap[productData.artisanEmail];
      const category = createdCategories.find(c => c.slug === productData.categorySlug);

      await Product.create({
        artisanId,
        categoryId: category._id,
        name: productData.name,
        description: productData.description,
        craftStory: productData.craftStory,
        price: productData.price,
        stockQuantity: productData.stockQuantity,
        specifications: {
          primaryMaterial: productData.primaryMaterial,
          dimensions: productData.dimensions,
          weight: productData.weight,
        },
        isCustomizable: productData.isCustomizable,
        productionTimeDays: productData.productionTimeDays,
        images: productData.images,
        isActive: true,
      });

      productCount++;
      console.log(`  ✅ Created product: ${productData.name}`);
    }

    console.log('👤 Creating test customer...');
    const hashedPassword = await bcrypt.hash(customerData.password, 10);
    await User.create({
      email: customerData.email,
      password: hashedPassword,
      fullName: customerData.fullName,
      phone: customerData.phone,
      role: customerData.role,
    });
    console.log('  ✅ Created customer account');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Categories: ${createdCategories.length}`);
    console.log(`   Artisans: ${artisansData.length}`);
    console.log(`   Products: ${productCount}`);
    console.log(`   Customers: 1`);
    console.log('\n🔐 Login Credentials:');
    console.log('   Customer:');
    console.log('     Email: customer@test.com');
    console.log('     Password: password123');
    console.log('\n   Artisans:');
    artisansData.forEach(a => {
      console.log(`     ${a.artisan.brandName}:`);
      console.log(`       Email: ${a.email}`);
      console.log(`       Password: password123`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
seedData();