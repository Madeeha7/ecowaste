const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const MarketplacePost = sequelize.define('MarketplacePost', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    wasteType: {
        type: DataTypes.STRING,
        allowNull: false
    },
    quantity: {
        type: DataTypes.STRING, // e.g., "10kg", "50 bottles"
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2), // 0 for free/donation
        defaultValue: 0.00
    },
    type: {
        type: DataTypes.ENUM('offer', 'request'), // Offer to sell/give, or Request to buy/receive
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('open', 'closed'),
        defaultValue: 'open'
    }
}, {
    timestamps: true
});

User.hasMany(MarketplacePost, { foreignKey: 'userId' });
MarketplacePost.belongsTo(User, { foreignKey: 'userId' });

module.exports = MarketplacePost;
