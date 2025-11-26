const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');

const Grievance = sequelize.define('Grievance', {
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
    category: {
        type: DataTypes.ENUM('missed_collection', 'illegal_dumping', 'suggestion', 'other'),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('submitted', 'in_progress', 'resolved', 'rejected'),
        defaultValue: 'submitted'
    },
    adminResponse: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: true
});

User.hasMany(Grievance, { foreignKey: 'userId' });
Grievance.belongsTo(User, { foreignKey: 'userId' });

module.exports = Grievance;
