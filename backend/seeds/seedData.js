const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');
const Booking = require('../models/Booking');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const users = [
  {
    name: 'Admin User',
    email: 'admin@rental.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1234567890',
    address: '123 Admin Street, City, Country',
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123',
    role: 'user',
    phone: '+1987654321',
    address: '456 User Avenue, City, Country',
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'jane123',
    role: 'user',
    phone: '+1122334455',
    address: '789 Customer Road, City, Country',
  },
];

const products = [
  {
    name: 'Canon EOS R5 Camera',
    description:
      'Professional mirrorless camera with 45MP full-frame sensor. Perfect for photography and videography projects.',
    category: 'Electronics',
    price: 50,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    available: true,
    location: 'New York, NY',
  },
  {
    name: 'DJI Mavic Air 2 Drone',
    description:
      'Advanced drone with 4K camera, 34-minute flight time, and intelligent shooting modes.',
    category: 'Electronics',
    price: 75,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400',
    available: true,
    location: 'Los Angeles, CA',
  },
  {
    name: 'Honda Civic 2023',
    description:
      'Comfortable sedan with excellent fuel economy. Perfect for city trips and weekend getaways.',
    category: 'Vehicles',
    price: 45,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
    available: true,
    location: 'Chicago, IL',
  },
  {
    name: 'Mountain Bike - Trek X-Caliber',
    description:
      'High-performance mountain bike with 29-inch wheels and front suspension.',
    category: 'Sports Equipment',
    price: 25,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=400',
    available: true,
    location: 'Denver, CO',
  },
  {
    name: 'Power Drill Set - DeWalt',
    description:
      'Complete cordless drill set with multiple bits and carrying case. Ideal for DIY projects.',
    category: 'Tools',
    price: 15,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400',
    available: true,
    location: 'Houston, TX',
  },
  {
    name: 'Party Tent 20x30',
    description:
      'Large outdoor tent perfect for weddings, parties, and events. Seats up to 100 people.',
    category: 'Party Supplies',
    price: 150,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400',
    available: true,
    location: 'Miami, FL',
  },
  {
    name: 'Office Desk - Standing',
    description:
      'Adjustable standing desk with electric height control. Modern design for home or office.',
    category: 'Furniture',
    price: 30,
    priceUnit: 'week',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400',
    available: true,
    location: 'San Francisco, CA',
  },
  {
    name: 'Professional Sound System',
    description:
      'Complete PA system with speakers, mixer, and microphones. Perfect for events and parties.',
    category: 'Electronics',
    price: 100,
    priceUnit: 'day',
    image: 'https://images.unsplash.com/photo-1519508234439-4f23643125c1?w=400',
    available: true,
    location: 'Austin, TX',
  },
];

const importData = async () => {
  try {
    await connectDB();
    
    console.log('Clearing existing data...');
    await User.deleteMany();
    await Product.deleteMany();
    await Booking.deleteMany();

    console.log('Creating users...');
    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0];

    console.log('Creating products...');
    const productsWithOwner = products.map((product) => ({
      ...product,
      owner: adminUser._id,
    }));

    await Product.insertMany(productsWithOwner);

    console.log('\n✅ Data Imported Successfully!');
    console.log('\n🔐 Default Login Credentials:');
    console.log('---------------------------');
    console.log('Admin:');
    console.log('  Email: admin@rental.com');
    console.log('  Password: admin123');
    console.log('\nUser:');
    console.log('  Email: john@example.com');
    console.log('  Password: john123');
    console.log('---------------------------\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error importing data:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    
    await User.deleteMany();
    await Product.deleteMany();
    await Booking.deleteMany();

    console.log('✅ Data Destroyed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error destroying data:', error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}