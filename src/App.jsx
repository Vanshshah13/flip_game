import React, { useEffect, useState } from "react";

const emojis = ["🚀", "🪐", "🌙", "⭐", "☄️", "🌌", "🛰️", "👨‍🚀"];

const App = () => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const shuffleCards = () => {
    const duplicated = [...emojis, ...emojis];

    const shuffled = duplicated
      .map((emoji, index) => ({
        id: index,
        value: emoji,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);

    setCards(shuffled);
    setMoves(0);
    setFlippedCards([]);
    setIsWon(false);
  };

  const handleClick = (clickedCard) => {
    if (clickedCard.isFlipped || clickedCard.isMatched) return;
    if (flippedCards.length === 2) return;

    const updatedCards = cards.map((card) =>
      card.id === clickedCard.id
        ? { ...card, isFlipped: true }
        : card
    );

    setCards(updatedCards);
    setFlippedCards([...flippedCards, clickedCard]);
  };

  useEffect(() => {
    shuffleCards();
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves((prev) => prev + 1);

      const [first, second] = flippedCards;

      if (first.value === second.value) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.value === first.value
              ? { ...card, isMatched: true }
              : card
          )
        );
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === first.id || card.id === second.id
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 800);
      }
    }
  }, [flippedCards]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.isMatched)) {
      setIsWon(true);
    }
  }, [cards]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black flex flex-col items-center justify-center p-6 text-white">

      {/* Glass Card Container */}
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8">

        <h1 className="text-4xl font-extrabold text-center mb-2 tracking-wide">
          🧠 Memory Game
        </h1>

        <p className="text-center mb-6 text-lg">
          Moves: <span className="font-bold text-indigo-400">{moves}</span>
        </p>

        <div className="grid grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="w-24 h-24 perspective"
              onClick={() => handleClick(card)}
            >
              <div
                className={`relative w-full h-full duration-500 transform-style ${
                  card.isFlipped || card.isMatched ? "rotate-y-180" : ""
                }`}
              >
                {/* Front */}
                <div className="absolute w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl font-bold backface-hidden shadow-lg cursor-pointer hover:scale-105 transition">
                  ?
                </div>

                {/* Back */}
                <div className="absolute w-full h-full bg-white text-black rounded-2xl flex items-center justify-center text-3xl rotate-y-180 backface-hidden shadow-inner">
                  {card.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={shuffleCards}
          className="mt-8 w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold tracking-wide"
        >
          Reset Game
        </button>
      </div>

      {/* Win Modal */}
      {isWon && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-white text-black p-10 rounded-3xl shadow-2xl text-center animate-bounce">
            <h2 className="text-3xl font-bold mb-4">🎉 You Won!</h2>
            <p className="mb-6 text-lg">Total Moves: {moves}</p>
            <button
              onClick={shuffleCards}
              className="px-8 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
