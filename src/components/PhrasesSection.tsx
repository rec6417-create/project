import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Volume2, Star } from "lucide-react";
import { phraseCategories } from "@/data/phrasesData";

interface PhrasesSectionProps {
  onProgress: (progress: number) => void;
}

const PhrasesSection = ({ onProgress }: PhrasesSectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (phrase: string) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(phrase)) {
      newFavorites.delete(phrase);
    } else {
      newFavorites.add(phrase);
    }
    setFavorites(newFavorites);
  };

  const speakPhrase = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Common Phrases</h2>
        <p className="text-muted-foreground">ყოველდღიური ფრაზები და გამონათქვამები</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {phraseCategories.map((cat, idx) => (
          <Button
            key={idx}
            variant={selectedCategory === idx ? "default" : "outline"}
            onClick={() => setSelectedCategory(idx)}
            className="gap-2"
          >
            {cat.category}
            <Badge variant="secondary" className="ml-2">
              {cat.categoryGeo}
            </Badge>
          </Button>
        ))}
      </div>

      <div className="grid gap-4">
        {phraseCategories[selectedCategory].phrases.map((phrase, idx) => (
          <Card
            key={idx}
            className="p-6 transition-all hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-bold text-primary">{phrase.en}</h3>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-8 w-8 p-0"
                    onClick={() => speakPhrase(phrase.en)}
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xl text-foreground">{phrase.geo}</p>
                <Badge variant="outline" className="text-sm">
                  {phrase.usage}
                </Badge>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className={`h-10 w-10 p-0 ${favorites.has(phrase.en) ? "text-warning" : ""}`}
                onClick={() => toggleFavorite(phrase.en)}
              >
                <Star
                  className="w-5 h-5"
                  fill={favorites.has(phrase.en) ? "currentColor" : "none"}
                />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {favorites.size > 0 && (
        <Card className="p-6 bg-gradient-to-br from-warning/10 to-warning/5">
          <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
            <Star className="w-5 h-5 text-warning" fill="currentColor" />
            Your Favorites
          </h4>
          <p className="text-muted-foreground">
            {favorites.size} ფრაზა შენახულია ფავორიტებში
          </p>
        </Card>
      )}
    </div>
  );
};

export default PhrasesSection;
