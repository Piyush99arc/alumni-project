#!/usr/bin/env node

const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');
const Job = require('./models/Job');
require('dotenv').config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/alumni-portal', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Connected to MongoDB');

    // Create test users
    const users = await User.create([
      {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@alumni.com',
        password: 'admin123',
        role: 'admin',
        profilePicture: 'https://via.placeholder.com/150/ff3b30/ffffff?text=AU',
        bio: 'System Administrator for Alumni Portal',
        headline: 'Platform Administrator',
        location: 'Headquarters',
        graduationYear: 2015,
        department: 'Information Technology',
        skills: ['System Administration', 'User Management', 'Platform Development'],
      },
      {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john@alumni.com',
        password: 'password123',
        profilePicture: 'https://via.placeholder.com/150/0066cc/ffffff?text=JS',
        bio: 'Software Engineer passionate about building great products',
        headline: 'Senior Full Stack Developer',
        location: 'San Francisco, CA',
        graduationYear: 2018,
        department: 'Computer Science',
        skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
      },
      {
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah@alumni.com',
        password: 'password123',
        profilePicture: 'https://via.placeholder.com/150/00a8e8/ffffff?text=SJ',
        bio: 'Product Manager at a leading tech startup',
        headline: 'Product Manager',
        location: 'New York, NY',
        graduationYear: 2019,
        department: 'Business Administration',
        skills: ['Product Strategy', 'Data Analysis', 'Leadership'],
      },
      {
        firstName: 'Michael',
        lastName: 'Brown',
        email: 'michael@alumni.com',
        password: 'password123',
        profilePicture: 'https://via.placeholder.com/150/ff4444/ffffff?text=MB',
        bio: 'Data Scientist working with AI and ML',
        headline: 'Data Scientist',
        location: 'Austin, TX',
        graduationYear: 2020,
        department: 'Data Science',
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'],
      },
    ]);

    console.log(`✅ Created ${users.length} test users`);

    // Create test posts
    const posts = await Post.create([
      {
        author: users[0]._id,
        content: 'Just launched a new feature at work! Excited to share what our team built. Feel free to reach out if you want to chat about React best practices!',
        visibility: 'public',
        category: 'update',
      },
      {
        author: users[1]._id,
        content: 'Looking for passionate engineers interested in joining our startup. We are building the future of product management tools. DM me for details!',
        visibility: 'public',
        category: 'other',
      },
      {
        author: users[2]._id,
        content: 'Just completed a 3-month ML project analyzing customer behavior. The insights were incredible! Anyone interested in discussing ML applications?',
        visibility: 'public',
        category: 'update',
      },
    ]);

    console.log(`✅ Created ${posts.length} test posts`);

    // Create test jobs
    const jobs = await Job.create([
      {
        postedBy: users[0]._id,
        title: 'Senior React Developer',
        description: 'We are looking for an experienced React developer to join our growing team. You will work on building scalable web applications.',
        company: 'Tech Corp',
        location: 'San Francisco, CA',
        jobType: 'Full-time',
        workMode: 'Remote',
        salary: { min: 120000, max: 160000, currency: 'USD' },
        skills: ['React', 'JavaScript', 'Node.js'],
        experience: 'Senior',
      },
      {
        postedBy: users[1]._id,
        title: 'Product Manager Intern',
        description: 'Join our product team as an intern. You will work directly with senior PMs to shape our product roadmap.',
        company: 'Innovation Labs',
        location: 'New York, NY',
        jobType: 'Internship',
        workMode: 'Hybrid',
        skills: ['Analytics', 'Communication'],
        experience: 'Entry-level',
      },
      {
        postedBy: users[2]._id,
        title: 'Machine Learning Engineer',
        description: 'We are building AI-powered solutions and need talented ML engineers. Experience with Python and TensorFlow required.',
        company: 'AI Innovations',
        location: 'Austin, TX',
        jobType: 'Full-time',
        workMode: 'On-site',
        salary: { min: 130000, max: 180000, currency: 'USD' },
        skills: ['Python', 'TensorFlow', 'Machine Learning'],
        experience: 'Mid-level',
      },
    ]);

    console.log(`✅ Created ${jobs.length} test jobs`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Test Accounts:');
    console.log('   Email: john@alumni.com, Password: password123');
    console.log('   Email: sarah@alumni.com, Password: password123');
    console.log('   Email: michael@alumni.com, Password: password123');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
