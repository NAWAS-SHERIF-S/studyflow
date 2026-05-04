import { DataTypes } from 'sequelize';

export default (sequelize) => {
    const StudyData = sequelize.define('StudyData', {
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
        subjects: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            defaultValue: []
        },
        examDate: {
            type: DataTypes.STRING,
            defaultValue: ''
        },
        studyHours: {
            type: DataTypes.INTEGER,
            defaultValue: 4
        },
        weakSubjects: {
            type: DataTypes.ARRAY(DataTypes.STRING),
            defaultValue: []
        },
        learningStyle: {
            type: DataTypes.STRING,
            defaultValue: 'Visual'
        }
    }, {
        timestamps: true,
    });

    return StudyData;
};
