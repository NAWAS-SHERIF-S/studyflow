import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Plus, X, BrainCircuit, RotateCw, ArrowRight, ArrowLeft, CheckCircle, Trophy } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const Flashcards = () => {
    const [decks, setDecks] = useState([]);

    useEffect(() => {
        const fetchDecks = async () => {
            try {
                const response = await axios.get('/flashcards');
                setDecks(response.data);
            } catch (error) {
                console.error("Error fetching decks:", error);
            }
        };
        fetchDecks();
    }, []);

    const [activeDeck, setActiveDeck] = useState(null);
    const [isCreatingDeck, setIsCreatingDeck] = useState(false);
    const [newDeckTitle, setNewDeckTitle] = useState('');
    const [studyMode, setStudyMode] = useState(false);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    // Deck Management
    const handleCreateDeck = async (e) => {
        e.preventDefault();
        if (!newDeckTitle.trim()) return;
        try {
            const response = await axios.post('/flashcards/deck', { title: newDeckTitle });
            setDecks([...decks, response.data]);
            setNewDeckTitle('');
            setIsCreatingDeck(false);
        } catch (error) {
            console.error("Error creating deck:", error);
        }
    };

    const deleteDeck = async (id) => {
        try {
            await axios.delete(`/flashcards/deck/${id}`);
            setDecks(decks.filter(d => d.id !== id));
            if (activeDeck?.id === id) setActiveDeck(null);
        } catch (error) {
            console.error("Error deleting deck:", error);
        }
    };

    // Study Logic
    const startStudy = (deck) => {
        setActiveDeck(deck);
        setStudyMode(true);
        setCurrentCardIndex(0);
        setIsFlipped(false);
    };

    const nextCard = () => {
        if (currentCardIndex < activeDeck.cards.length - 1) {
            setIsFlipped(false);
            setTimeout(() => setCurrentCardIndex(prev => prev + 1), 150);
        }
    };

    const prevCard = () => {
        if (currentCardIndex > 0) {
            setIsFlipped(false);
            setTimeout(() => setCurrentCardIndex(prev => prev - 1), 150);
        }
    };

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    // Add Card Logic (Simplified for now)
    const [newFront, setNewFront] = useState('');
    const [newBack, setNewBack] = useState('');

    const addCardToDeck = async (e) => {
        e.preventDefault();
        if (!newFront.trim() || !newBack.trim() || !activeDeck) return;

        try {
            const response = await axios.post(`/flashcards/deck/${activeDeck.id}/cards`, {
                front: newFront,
                back: newBack
            });

            const newCard = response.data;
            let updatedActiveDeck = null;

            const updatedDecks = decks.map(d => {
                if (d.id === activeDeck.id) {
                    const mappedDeck = {
                        ...d,
                        cards: [...d.cards, newCard]
                    };
                    updatedActiveDeck = mappedDeck;
                    return mappedDeck;
                }
                return d;
            });

            setDecks(updatedDecks);
            setActiveDeck(updatedActiveDeck);

            setNewFront('');
            setNewBack('');
        } catch (error) {
            console.error("Error adding card:", error);
        }
    };


    return (
        <div className="space-y-8 pb-8 h-[calc(100vh-100px)]">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100">Flashcards</h1>
                    <p className="text-stone-600 dark:text-stone-400 mt-2 text-lg">Master your subjects with active recall.</p>
                </div>
                {!studyMode && (
                    <Button onClick={() => setIsCreatingDeck(true)}>
                        <Plus size={20} className="mr-2" />
                        New Deck
                    </Button>
                )}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">

                {/* Left Sidebar: Deck List */}
                <Card className={`lg:col-span-1 h-fit max-h-[600px] overflow-hidden flex flex-col ${studyMode ? 'hidden lg:flex opacity-50 pointer-events-none' : ''}`}>
                    <CardHeader className="border-b border-stone-100 dark:border-stone-800">
                        <CardTitle className="flex items-center gap-2">
                            <BrainCircuit size={20} className="text-stone-400" />
                            Your Decks
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 overflow-y-auto flex-1 custom-scrollbar">
                        {isCreatingDeck && (
                            <form onSubmit={handleCreateDeck} className="p-4 border-b border-stone-100 dark:border-stone-800 bg-stone-50 dark:bg-stone-900/50">
                                <Input
                                    autoFocus
                                    placeholder="Deck Title..."
                                    value={newDeckTitle}
                                    onChange={e => setNewDeckTitle(e.target.value)}
                                    className="mb-2"
                                />
                                <div className="flex gap-2">
                                    <Button type="submit" size="sm" className="w-full">Create</Button>
                                    <Button type="button" variant="ghost" size="sm" onClick={() => setIsCreatingDeck(false)}>Cancel</Button>
                                </div>
                            </form>
                        )}

                        <div className="p-4 space-y-3">
                            {decks.map(deck => (
                                <div
                                    key={deck.id}
                                    onClick={() => !studyMode && setActiveDeck(deck)}
                                    className={twMerge(
                                        "group flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all border",
                                        activeDeck?.id === deck.id
                                            ? "bg-stone-900 text-white border-stone-900 shadow-lg dark:bg-stone-100 dark:text-stone-900"
                                            : "bg-white text-stone-700 border-stone-200 hover:border-stone-300 hover:shadow-md dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700"
                                    )}
                                >
                                    <div>
                                        <h3 className="font-bold">{deck.title}</h3>
                                        <p className={twMerge("text-xs mt-1", activeDeck?.id === deck.id ? "text-stone-400 dark:text-stone-500" : "text-stone-500")}>
                                            {deck.cards.length} Cards
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); startStudy(deck); }}
                                            className={twMerge("p-2 rounded-full", activeDeck?.id === deck.id ? "hover:bg-white/20" : "hover:bg-stone-100 dark:hover:bg-stone-700")}
                                            title="Start Studying"
                                        >
                                            <ArrowRight size={16} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteDeck(deck.id); }}
                                            className={twMerge("p-2 rounded-full", activeDeck?.id === deck.id ? "hover:bg-red-500/20 text-red-400" : "hover:bg-red-100 dark:hover:bg-red-900/30 text-stone-400 hover:text-red-500")}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Right Area: Study Mode or Deck Details */}
                <div className="lg:col-span-2 h-full">
                    {studyMode && activeDeck ? (
                        <div className="h-full flex flex-col items-center justify-center max-w-xl mx-auto py-8">
                            <div className="w-full flex justify-between items-center mb-6">
                                <Button variant="ghost" onClick={() => setStudyMode(false)} className="text-stone-500">
                                    <X size={20} className="mr-2" /> Exit
                                </Button>
                                <div className="text-stone-400 font-mono text-sm">
                                    {currentCardIndex + 1} / {activeDeck.cards.length}
                                </div>
                            </div>

                            {/* 3D Flip Card */}
                            <div
                                className="relative w-full aspect-[3/2] cursor-pointer perspective-1000 group"
                                onClick={handleFlip}
                            >
                                <div className={twMerge(
                                    "w-full h-full transition-all duration-500 transform-style-3d shadow-2xl rounded-3xl",
                                    isFlipped ? "rotate-y-180" : ""
                                )}>
                                    {/* Front */}
                                    <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center p-8 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-3xl">
                                        <p className="text-stone-400 text-sm font-bold uppercase tracking-widest mb-4">Front</p>
                                        <p className="text-3xl text-center font-serif text-stone-900 dark:text-stone-100 leading-tight">
                                            {activeDeck.cards[currentCardIndex]?.front}
                                        </p>
                                        <p className="absolute bottom-8 text-stone-400 text-xs animate-pulse">Click to flip</p>
                                    </div>

                                    {/* Back */}
                                    <div className="absolute inset-0 backface-hidden rotate-y-180 flex flex-col items-center justify-center p-8 bg-stone-900 dark:bg-stone-100 border border-stone-800 dark:border-stone-200 rounded-3xl text-white dark:text-stone-900">
                                        <p className="text-stone-500 dark:text-stone-400 text-sm font-bold uppercase tracking-widest mb-4">Back</p>
                                        <p className="text-2xl text-center font-medium leading-relaxed">
                                            {activeDeck.cards[currentCardIndex]?.back}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center gap-6 mt-10">
                                <Button
                                    onClick={prevCard}
                                    variant="secondary"
                                    className="rounded-full w-14 h-14 p-0 flex items-center justify-center"
                                    disabled={currentCardIndex === 0}
                                >
                                    <ArrowLeft size={24} />
                                </Button>

                                <Button
                                    onClick={handleFlip}
                                    variant="outline"
                                    className="rounded-full h-14 px-8 border-2 font-bold text-stone-500 border-stone-200 dark:border-stone-700 hover:border-stone-400"
                                >
                                    <RotateCw size={20} className={twMerge("mr-2 transition-transform duration-500", isFlipped ? "rotate-180" : "")} />
                                    Flip
                                </Button>

                                <Button
                                    onClick={nextCard}
                                    className="rounded-full w-14 h-14 p-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-500/30"
                                    disabled={currentCardIndex === activeDeck.cards.length - 1}
                                >
                                    <ArrowRight size={24} />
                                </Button>
                            </div>
                        </div>
                    ) : activeDeck ? (
                        <div className="h-full flex flex-col">
                            {/* Deck Details View */}
                            <div className="glass-card p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">{activeDeck.title}</h2>
                                        <p className="text-stone-500 mt-2">{activeDeck.cards.length} cards in this deck</p>
                                    </div>
                                    <Button onClick={() => startStudy(activeDeck)} className="shadow-xl shadow-stone-900/20">
                                        <ArrowRight size={20} className="mr-2" />
                                        Study Now
                                    </Button>
                                </div>

                                {/* Add New Card Form */}
                                <div className="mb-8 p-6 bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 shadow-sm">
                                    <h3 className="font-bold text-stone-700 dark:text-stone-300 mb-4 block">Add New Card</h3>
                                    <form onSubmit={addCardToDeck} className="flex flex-col gap-4">
                                        <Input
                                            placeholder="Front (Question)"
                                            value={newFront}
                                            onChange={e => setNewFront(e.target.value)}
                                        />
                                        <div className="relative">
                                            <Input
                                                placeholder="Back (Answer)"
                                                value={newBack}
                                                onChange={e => setNewBack(e.target.value)}
                                            />
                                            <button
                                                type="submit"
                                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-stone-900 text-white rounded-lg hover:scale-105 transition-transform"
                                            >
                                                <Plus size={18} />
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                {/* Card List Preview */}
                                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
                                    {activeDeck.cards.length === 0 ? (
                                        <div className="text-center py-10 text-stone-400 italic">No cards yet. Add one above!</div>
                                    ) : (
                                        activeDeck.cards.map(card => (
                                            <div key={card.id} className="grid grid-cols-2 gap-4 p-4 bg-white/50 dark:bg-stone-800/50 rounded-xl border border-stone-100 dark:border-stone-700/50 text-sm">
                                                <div className="font-medium text-stone-900 dark:text-stone-200">{card.front}</div>
                                                <div className="text-stone-500 dark:text-stone-400 border-l border-stone-200 dark:border-stone-700 pl-4">{card.back}</div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-stone-400 bg-stone-50/50 dark:bg-stone-900/20 rounded-3xl border border-dashed border-stone-200 dark:border-stone-800">
                            <BrainCircuit size={64} className="mb-4 opacity-20" />
                            <p>Select a deck to manage or study</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Flashcards;
