import { DataTypes } from 'sequelize';

export const defineFlashcardDeckFunc = (sequelize) => {
    const FlashcardDeck = sequelize.define('FlashcardDeck', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        }
    }, {
        timestamps: true,
    });

    return FlashcardDeck;
};

export const defineFlashcardFunc = (sequelize) => {
    const Flashcard = sequelize.define('Flashcard', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        deckId: {
            type: DataTypes.UUID,
            allowNull: false,
        },
        front: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        back: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }, {
        timestamps: true,
    });

    return Flashcard;
};
