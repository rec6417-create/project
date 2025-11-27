import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Volume2, MessageSquare } from "lucide-react";
import { dialogues } from "@/data/dialoguesData";

interface DialoguesSectionProps {
  onProgress: (progress: number) => void;
}

const DialoguesSection = ({ onProgress }: DialoguesSectionProps) => {
  const [selectedDialogue, setSelectedDialogue] = useState(0);
  const [showTranslation, setShowTranslation] = useState(true);

  const speakLine = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const dialogue = dialogues[selectedDialogue];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Dialogues & Conversations</h2>
        <p className="text-muted-foreground">დიალოგები და საუბრები რეალურ სიტუაციებში</p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {dialogues.map((dlg, idx) => (
          <Button
            key={idx}
            variant={selectedDialogue === idx ? "default" : "outline"}
            onClick={() => setSelectedDialogue(idx)}
            className="gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            {dlg.title}
          </Button>
        ))}
      </div>

      <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="space-y-4 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-2">{dialogue.title}</h3>
              <Badge variant="secondary" className="text-base mb-4">
                {dialogue.titleGeo}
              </Badge>
              <p className="text-muted-foreground">{dialogue.scenario}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowTranslation(!showTranslation)}
            >
              {showTranslation ? "Hide" : "Show"} Georgian
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {dialogue.lines.map((line, idx) => (
            <Card key={idx} className="p-4 transition-all hover:shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="font-bold">
                    {line.speaker}
                  </Badge>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => speakLine(line.en)}
                    className="h-8 w-8 p-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-lg font-medium">{line.en}</p>
                {showTranslation && (
                  <p className="text-muted-foreground">{line.geo}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-info/10 to-info/5">
        <h4 className="font-bold text-lg mb-2">💡 Practice Tip</h4>
        <p className="text-muted-foreground">
          სცადეთ ხმამაღლა წაიკითხოთ ეს დიალოგები. ეს დაგეხმარებათ გაიუმჯობესოთ წარმოთქმა და დაიმახსოვროთ ფრაზები უკეთ.
        </p>
      </Card>
    </div>
  );
};

export default DialoguesSection;
