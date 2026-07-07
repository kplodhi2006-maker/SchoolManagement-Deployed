//utils/createAdmin.js


const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

const createAdminIfNotExists = async () => {
    try {
        const existingAdmin = await Admin.findOne({ uniqueId: 'ADM0001' });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('kp1234', 10);
            const admin = new Admin({
                uniqueId: 'ADM0001',
                name: 'Admin User',
                email: 'kplodhi2006@gmail.com',
                password: hashedPassword,
                role: 'admin'
            });
            await admin.save();
            console.log('✅ Admin created: ID=ADM0001, Password=kp1234');
        } else {
            console.log('Admin already exists');
        }
    } catch (error) {
        console.error('Error creating admin:', error);
    }
};

module.exports = { createAdminIfNotExists };