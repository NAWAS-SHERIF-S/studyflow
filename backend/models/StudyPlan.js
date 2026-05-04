import { DataTypes } from 'sequelize';

export default (sequelize) => {
    const StudyPlan = sequelize.define('StudyPlan', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
            unique: true, // 1-to-1 relationship
        },
        planData: {
            type: DataTypes.JSONB,
            defaultValue: []
        }
    }, {
        timestamps: true,
    });

    return StudyPlan;
};
