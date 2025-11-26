const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const WasteLog = sequelize.define('WasteLog', {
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
    wasteType: {
        type: DataTypes.ENUM('biodegradable', 'non-biodegradable', 'hazardous', 'recyclable'),
        allowNull: false
    },
    weightInKg: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    disposalMethod: {
        type: DataTypes.STRING, // e.g., "Composting", "Recycling Center", "Landfill"
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('pending', 'collected', 'processed'),
        defaultValue: 'pending'
    },
    collectionDate: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    timestamps: true
});

User.hasMany(WasteLog, { foreignKey: 'userId' });
WasteLog.belongsTo(User, { foreignKey: 'userId' });

module.exports = WasteLog;
