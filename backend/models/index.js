import { sequelize } from '../db.js';

// Import all models
import defineUserFunc from './User.js';
import defineStudyDataFunc from './StudyData.js';
import defineStudyPlanFunc from './StudyPlan.js';
import { defineFlashcardDeckFunc, defineFlashcardFunc } from './FlashcardDeck.js';

// Initialize models
const User = defineUserFunc(sequelize);
const StudyData = defineStudyDataFunc(sequelize);
const StudyPlan = defineStudyPlanFunc(sequelize);
const FlashcardDeck = defineFlashcardDeckFunc(sequelize);
const Flashcard = defineFlashcardFunc(sequelize);

// Define associations (Relationships)

// 1-to-1: User and StudyData
User.hasOne(StudyData, { foreignKey: 'userId', onDelete: 'CASCADE' });
StudyData.belongsTo(User, { foreignKey: 'userId' });

// 1-to-1: User and StudyPlan
User.hasOne(StudyPlan, { foreignKey: 'userId', onDelete: 'CASCADE' });
StudyPlan.belongsTo(User, { foreignKey: 'userId' });

// 1-to-many: User and FlashcardDeck
User.hasMany(FlashcardDeck, { foreignKey: 'userId', onDelete: 'CASCADE' });
FlashcardDeck.belongsTo(User, { foreignKey: 'userId' });

// 1-to-many: FlashcardDeck and Flashcard
FlashcardDeck.hasMany(Flashcard, { foreignKey: 'deckId', onDelete: 'CASCADE', as: 'cards' });
Flashcard.belongsTo(FlashcardDeck, { foreignKey: 'deckId' });

export {
    sequelize,
    User,
    StudyData,
    StudyPlan,
    FlashcardDeck,
    Flashcard
};
