import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { vocabularyCategories } from "@/data/vocabularyData";

interface FlashcardsSectionProps {
  onProgress: (progress: number) => void;
}

const FlashcardsSection = ({ onProgress }: FlashcardsSectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<Set<number>>(new Set());

  const category = vocabularyCategories[selectedCategory];
  const card = category.words[currentCard];

  const handleNext = () => {
    if (currentCard < category.words.length - 1) {
      setCurrentCard(currentCard + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
      setIsFlipped(false);
    }
  };

  const handleKnown = () => {
    const newKnown = new Set(knownCards);
    newKnown.add(currentCard);
    setKnownCards(newKnown);
    const progress = Math.round((newKnown.size / category.words.length) * 100);
    onProgress(progress);
    handleNext();
  };

  const handleUnknown = () => {
    handleNext();
  };

  const resetProgress = () => {
    setKnownCards(new Set());
    setCurrentCard(0);
    setIsFlipped(false);
    onProgress(0);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Flashcards</h2>
        <p className="text-muted-foreground">სწრაფი შესწავლა ფლეშკარდებით</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {vocabularyCategories.map((cat, idx) => (
          <Button
            key={idx}
            variant={selectedCategory === idx ? "default" : "outline"}
            onClick={() => {
              setSelectedCategory(idx);
              setCurrentCard(0);
              setIsFlipped(false);
              setKnownCards(new Set());
              onProgress(0);
            }}
            className="gap-2"
          >
            <span className="text-xl">{cat.icon}</span>
            {cat.name}
          </Button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-base">
            Card {currentCard + 1} / {category.words.length}
          </Badge>
          <div className="flex items-center gap-2">
            <Badge variant="default" className="bg-success">
              Known: {knownCards.size} / {category.words.length}
            </Badge>
            <Button size="sm" variant="ghost" onClick={resetProgress}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Card
          className="relative h-80 cursor-pointer transition-all hover:shadow-lg"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="text-center space-y-4">
              {!isFlipped ? (
                <>
                  <p className="text-6xl font-bold text-primary">{card.en}</p>
                  <p className="text-muted-foreground">Click to reveal</p>
                </>
              ) : (
                <>
                  <p className="text-5xl font-bold">{card.geo}</p>
                  <div className="p-4 bg-muted/50 rounded-lg max-w-md mx-auto">
                    <p className="text-lg italic">"{card.example}"</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentCard === 0}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <div className="flex gap-3">
            <Button
              variant="destructive"
              onClick={handleUnknown}
              disabled={currentCard === category.words.length - 1}
            >
              Don't Know
            </Button>
            <Button
              variant="default"
              className="bg-success hover:bg-success/90"
              onClick={handleKnown}
              disabled={currentCard === category.words.length - 1}
            >
              Know It
            </Button>
          </div>

          <Button
            variant="outline"
            onClick={handleNext}
            disabled={currentCard === category.words.length - 1}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {knownCards.size === category.words.length && (
          <Card className="p-6 bg-gradient-to-br from-success/20 to-accent/20 border-2 border-success text-center">
            <h3 className="text-2xl font-bold mb-2">🎉 Excellent!</h3>
            <p className="text-lg">You've mastered all cards in this category!</p>
            <p className="text-muted-foreground">შენ დაეუფლე ყველა ბარათს ამ კატეგორიაში!</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default FlashcardsSection;
