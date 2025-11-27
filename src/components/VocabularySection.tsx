import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Volume2 } from "lucide-react";
import { vocabularyCategories } from "@/data/vocabularyData";

interface VocabularySectionProps {
  onProgress: (progress: number) => void;
}

const VocabularySection = ({ onProgress }: VocabularySectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const handleWordLearned = (word: string) => {
    const newLearned = new Set(learnedWords);
    if (newLearned.has(word)) {
      newLearned.delete(word);
    } else {
      newLearned.add(word);
    }
    setLearnedWords(newLearned);
    
    const totalWords = vocabularyCategories.reduce((sum, cat) => sum + cat.words.length, 0);
    const progress = Math.round((newLearned.size / totalWords) * 100);
    onProgress(progress);
  };

  const speakWord = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Vocabulary Learning</h2>
        <p className="text-muted-foreground">ლექსიკის შესწავლა კატეგორიების მიხედვით</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {vocabularyCategories.map((category, idx) => (
          <Button
            key={idx}
            variant={selectedCategory === idx ? "default" : "outline"}
            onClick={() => setSelectedCategory(idx)}
            className="gap-2"
          >
            <span className="text-xl">{category.icon}</span>
            {category.name}
            <Badge variant="secondary" className="ml-2">
              {category.nameGeo}
            </Badge>
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {vocabularyCategories[selectedCategory].words.map((word, idx) => (
          <Card
            key={idx}
            className={`p-6 transition-all hover:shadow-lg cursor-pointer ${
              learnedWords.has(word.en) ? "border-2 border-success bg-success/5" : ""
            }`}
            onClick={() => handleWordLearned(word.en)}
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-bold text-primary">{word.en}</h3>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(word.en);
                      }}
                    >
                      <Volume2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-lg text-muted-foreground">{word.geo}</p>
                </div>
                {learnedWords.has(word.en) && (
                  <Badge variant="default" className="bg-success">
                    ✓ Learned
                  </Badge>
                )}
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-foreground italic">"{word.example}"</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <span>
          {learnedWords.size} / {vocabularyCategories.reduce((sum, cat) => sum + cat.words.length, 0)} სიტყვა
          ისწავლეთ
        </span>
      </div>
    </div>
  );
};

export default VocabularySection;
