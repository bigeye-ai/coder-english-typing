import { CATEGORIES } from '@/data/vocabularies';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Code2, GitBranch, AlertCircle } from 'lucide-react';
import { useLocation } from 'wouter';

const CATEGORY_ICONS = {
  1: <Code2 className="w-12 h-12 text-primary" />,
  2: <GitBranch className="w-12 h-12 text-primary" />,
  3: <AlertCircle className="w-12 h-12 text-primary" />,
};

export default function Home() {
  const [, setLocation] = useLocation();

  const handleStartPractice = (categoryId: number) => {
    setLocation(`/practice?categoryId=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      {/* Header */}
      <div className="py-16 px-4 text-center">
        <h1 className="text-5xl font-bold gradient-text mb-4">Coder English Typing</h1>
        <p className="text-xl text-muted-foreground mb-2">
          Master programming vocabulary through interactive typing practice.
        </p>
        <p className="text-lg text-muted-foreground">
          Improve your English skills while learning coding concepts.
        </p>
      </div>

      {/* Main Content */}
      <div className="container max-w-5xl px-4 pb-16">
        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {CATEGORIES.map((category) => (
            <Card key={category.id} className="card-elegant p-8 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
              <div className="mb-4">
                {CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS]}
              </div>
              <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
              <p className="text-muted-foreground mb-6 flex-1">{category.description}</p>
              <Button
                onClick={() => handleStartPractice(category.id)}
                className="w-full"
              >
                Start Practice
              </Button>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="card-elegant p-8 bg-gradient-to-r from-primary/5 to-accent/5">
          <h2 className="text-2xl font-bold mb-6">Welcome to Coder English!</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">34+</div>
              <p className="text-muted-foreground">Vocabulary Items</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">3</div>
              <p className="text-muted-foreground">Practice Categories</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">∞</div>
              <p className="text-muted-foreground">Learning Potential</p>
            </div>
          </div>
          <p className="text-foreground mt-8 leading-relaxed">
            This platform is designed to help you master English vocabulary commonly used in programming. 
            Whether you're learning JavaScript, Python, or working with GitHub, we've got comprehensive 
            vocabulary sets to improve your typing speed and accuracy. Start practicing today and watch 
            your programming English skills improve!
          </p>
        </Card>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">🔊 Audio Pronunciation</h3>
            <p className="text-muted-foreground">
              Each word is accompanied by native English pronunciation to help you learn the correct way to say programming terms.
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">⚡ Speed Testing</h3>
            <p className="text-muted-foreground">
              Track your typing speed (WPM) and accuracy in real-time as you practice. Watch yourself improve!
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">💾 Local Storage</h3>
            <p className="text-muted-foreground">
              Your practice data is saved locally in your browser. No login required, just start practicing!
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">📊 Progress Tracking</h3>
            <p className="text-muted-foreground">
              Monitor your progress with detailed statistics including accuracy rates and typing speed improvements.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
