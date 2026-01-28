import { useEffect, useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, Code, GitBranch, AlertCircle } from 'lucide-react';
import PracticePage from './PracticePage';

const categoryIcons: Record<string, React.ReactNode> = {
  'programming-keywords': <Code className="w-8 h-8" />,
  'github-vocabulary': <GitBranch className="w-8 h-8" />,
  'error-messages': <AlertCircle className="w-8 h-8" />,
};

export default function PracticeHub() {
  const { user, isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  
  const { data: categories, isLoading } = trpc.vocabulary.getCategories.useQuery();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Coder English Typing</h1>
          <p className="text-muted-foreground mb-6">
            Please log in to start practicing programming English vocabulary.
          </p>
        </Card>
      </div>
    );
  }

  if (selectedCategory) {
    return (
      <PracticePage
        categoryId={selectedCategory}
        onBack={() => setSelectedCategory(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 gradient-text">
            Coder English Typing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Master programming vocabulary through interactive typing practice.
            Improve your English skills while learning coding concepts.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {isLoading ? (
            <div className="col-span-full flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : categories && categories.length > 0 ? (
            categories.map((category) => (
              <Card
                key={category.id}
                className="card-elegant p-8 cursor-pointer hover:scale-105 transition-transform"
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="text-primary mb-4">
                    {categoryIcons[category.slug] || <Code className="w-8 h-8" />}
                  </div>
                  <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
                  <p className="text-muted-foreground mb-6">
                    {category.description}
                  </p>
                  <Button className="w-full">Start Practice</Button>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No categories available</p>
            </div>
          )}
        </div>

        {/* Welcome Section */}
        <Card className="card-elegant p-12 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Welcome, {user?.name}!</h2>
            <p className="text-lg text-muted-foreground mb-6">
              This platform is designed to help you master English vocabulary commonly used in programming.
              Whether you're learning JavaScript, Python, or working with GitHub, we've got comprehensive
              vocabulary sets to improve your typing speed and accuracy.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">34+</div>
                <p className="text-sm text-muted-foreground">Vocabulary Items</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">3</div>
                <p className="text-sm text-muted-foreground">Practice Categories</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">∞</div>
                <p className="text-sm text-muted-foreground">Learning Potential</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
