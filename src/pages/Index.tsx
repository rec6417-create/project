import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Download, GraduationCap, MessageSquare, FileText, Award, Sparkles, Layers } from "lucide-react";
import VocabularySection from "@/components/VocabularySection";
import GrammarSection from "@/components/GrammarSection";
import PhrasesSection from "@/components/PhrasesSection";
import ExercisesSection from "@/components/ExercisesSection";
import DialoguesSection from "@/components/DialoguesSection";
import FlashcardsSection from "@/components/FlashcardsSection";

type Section = "home" | "vocabulary" | "grammar" | "phrases" | "exercises" | "dialogues" | "flashcards";

const Index = () => {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [progress, setProgress] = useState(0);

  const handleDownloadAll = () => {
    const content = `
ENGLISH LEARNING MATERIALS
==========================

VOCABULARY
----------
Animals: dog (ძაღლი), cat (კატა), bird (ჩიტი), fish (თევზი)
Colors: red (წითელი), blue (ლურჯი), green (მწვანე), yellow (ყვითელი)
Numbers: one (ერთი), two (ორი), three (სამი), four (ოთხი)

GRAMMAR
-------
Present Simple: I work (მე ვმუშაობ), You work (შენ მუშაობ)
Past Simple: I worked (მე ვიმუშავე), You worked (შენ იმუშავე)
Future: I will work (მე ვიმუშავებ), You will work (შენ იმუშავებ)

COMMON PHRASES
--------------
Hello - გამარჯობა
Thank you - გმადლობთ
Good morning - დილა მშვიდობისა
How are you? - როგორ ხარ?
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "english-learning-materials.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "vocabulary":
        return <VocabularySection onProgress={setProgress} />;
      case "grammar":
        return <GrammarSection onProgress={setProgress} />;
      case "phrases":
        return <PhrasesSection onProgress={setProgress} />;
      case "exercises":
        return <ExercisesSection onProgress={setProgress} />;
      case "dialogues":
        return <DialoguesSection onProgress={setProgress} />;
      case "flashcards":
        return <FlashcardsSection onProgress={setProgress} />;
      default:
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4 py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mb-4">
                <GraduationCap className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                English Learning Platform
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                ინგლისური ენის სწავლების ყოვლისმომცველი პლატფორმა ქართულენოვანი მომხმარებლებისთვის
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.1s" }}
                onClick={() => setActiveSection("vocabulary")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Vocabulary</h3>
                    <p className="text-sm text-muted-foreground">
                      ლექსიკის შესწავლა კატეგორიების მიხედვით
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.2s" }}
                onClick={() => setActiveSection("grammar")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <FileText className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Grammar</h3>
                    <p className="text-sm text-muted-foreground">
                      გრამატიკული წესები და მაგალითები
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.3s" }}
                onClick={() => setActiveSection("phrases")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-info/10 flex items-center justify-center group-hover:bg-info/20 transition-colors">
                    <MessageSquare className="w-6 h-6 text-info" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Phrases</h3>
                    <p className="text-sm text-muted-foreground">
                      ყოველდღიური ფრაზები და გამონათქვამები
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.4s" }}
                onClick={() => setActiveSection("exercises")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center group-hover:bg-warning/20 transition-colors">
                    <Award className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Exercises</h3>
                    <p className="text-sm text-muted-foreground">
                      ინტერაქტიული სავარჯიშოები პრაქტიკისთვის
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.5s" }}
                onClick={() => setActiveSection("dialogues")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center group-hover:bg-success/20 transition-colors">
                    <MessageSquare className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Dialogues</h3>
                    <p className="text-sm text-muted-foreground">
                      რეალური დიალოგები და საუბრები
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-6 hover:shadow-lg transition-all cursor-pointer group border-2 hover:border-primary animate-slide-up"
                style={{ animationDelay: "0.6s" }}
                onClick={() => setActiveSection("flashcards")}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Layers className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">Flashcards</h3>
                    <p className="text-sm text-muted-foreground">
                      სწრაფი შესწავლა ბარათებით
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-2">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Download All Materials</h3>
                  <p className="text-muted-foreground">
                    ჩამოტვირთეთ ყველა სასწავლო მასალა ერთად
                  </p>
                </div>
                <Button size="lg" onClick={handleDownloadAll} className="gap-2">
                  <Download className="w-5 h-5" />
                  Download
                </Button>
              </div>
            </Card>

            <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <h3 className="text-2xl font-bold mb-4">Your Progress</h3>
              <Progress value={progress} className="h-3" />
              <p className="text-sm text-muted-foreground mt-2">{progress}% Complete</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setActiveSection("home")}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">LearnEnglish</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={activeSection === "vocabulary" ? "default" : "ghost"}
                onClick={() => setActiveSection("vocabulary")}
                size="sm"
              >
                Vocabulary
              </Button>
              <Button
                variant={activeSection === "grammar" ? "default" : "ghost"}
                onClick={() => setActiveSection("grammar")}
                size="sm"
              >
                Grammar
              </Button>
              <Button
                variant={activeSection === "phrases" ? "default" : "ghost"}
                onClick={() => setActiveSection("phrases")}
                size="sm"
              >
                Phrases
              </Button>
              <Button
                variant={activeSection === "exercises" ? "default" : "ghost"}
                onClick={() => setActiveSection("exercises")}
                size="sm"
              >
                Exercises
              </Button>
              <Button
                variant={activeSection === "dialogues" ? "default" : "ghost"}
                onClick={() => setActiveSection("dialogues")}
                size="sm"
              >
                Dialogues
              </Button>
              <Button
                variant={activeSection === "flashcards" ? "default" : "ghost"}
                onClick={() => setActiveSection("flashcards")}
                size="sm"
              >
                Flashcards
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">{renderSection()}</main>

      <footer className="border-t mt-20 py-8 bg-card/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 English Learning Platform.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
