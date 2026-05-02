const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    try {
        console.log('Testing MongoDB connection...');
        console.log('MongoDB URI:', process.env.MONGO_URI);
        
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB successfully!');
        
        // List all databases
        const admin = mongoose.connection.db.admin();
        const databases = await admin.listDatabases();
        console.log('\n📊 Available databases:');
        databases.databases.forEach(db => {
            console.log(`- ${db.name} (${db.sizeOnDisk} bytes)`);
        });
        
        // Check if mentoring_system exists
        const mentoringSystemDb = databases.databases.find(db => db.name === 'mentoring_system');
        if (mentoringSystemDb) {
            console.log('\n✅ mentoring_system database found!');
            
            // Connect to mentoring_system and list collections
            const db = mongoose.connection.db;
            const collections = await db.listCollections().toArray();
            console.log('\n📁 Collections in mentoring_system:');
            collections.forEach(collection => {
                console.log(`- ${collection.name}`);
            });
        } else {
            console.log('\n❌ mentoring_system database NOT found!');
            console.log('Creating test data...');
            
            // Create a test collection
            const db = mongoose.connection.db;
            await db.createCollection('test');
            console.log('✅ Created test collection');
        }
        
        await mongoose.disconnect();
        console.log('\n🔌 Disconnected from MongoDB');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

testConnection();
