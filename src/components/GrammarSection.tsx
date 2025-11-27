import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen } from "lucide-react";
import { grammarTopics } from "@/data/grammarData";

interface GrammarSectionProps {
  onProgress: (progress: number) => void;
}

const GrammarSection = ({ onProgress }: GrammarSectionProps) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold">Grammar Rules</h2>
        <p className="text-muted-foreground">გრამატიკული წესები და მაგალითები</p>
      </div>

      <Tabs defaultValue="0" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-3 mb-8">
          {grammarTopics.map((topic, idx) => (
            <TabsTrigger key={idx} value={idx.toString()} className="gap-2">
              <BookOpen className="w-4 h-4" />
              {topic.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {grammarTopics.map((topic, idx) => (
          <TabsContent key={idx} value={idx.toString()} className="space-y-6">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="space-y-4">
                <div>
                  <h3 className="text-3xl font-bold mb-2">{topic.title}</h3>
                  <Badge variant="secondary" className="text-base">
                    {topic.titleGeo}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-lg">{topic.description}</p>
                  <p className="text-muted-foreground">{topic.descriptionGeo}</p>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-primary">📚</span>
                  Rules / წესები
                </h4>
                <ul className="space-y-3">
                  {topic.rules.map((rule, ruleIdx) => (
                    <li key={ruleIdx} className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-medium">{rule.en}</p>
                      <p className="text-sm text-muted-foreground">{rule.geo}</p>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-accent">✏️</span>
                  Examples / მაგალითები
                </h4>
                <ul className="space-y-3">
                  {topic.examples.map((example, exIdx) => (
                    <li key={exIdx} className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-medium text-primary">{example.en}</p>
                      <p className="text-sm text-muted-foreground">{example.geo}</p>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default GrammarSection;
