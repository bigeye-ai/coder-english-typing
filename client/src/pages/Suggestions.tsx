import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Lightbulb, TrendingUp, Target } from 'lucide-react';

export default function Suggestions() {
  const { isAuthenticated } = useAuth();
  const { data: suggestions, isLoading: suggestionsLoading } = trpc.practice.getPersonalizedSuggestions.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  const { data: analysis, isLoading: analysisLoading } = trpc.practice.analyzeWeakAreas.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Please log in to view personalized suggestions</p>
        </Card>
      </div>
    );
  }

  const isLoading = suggestionsLoading || analysisLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-8">
      <div className="container max-w-3xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Personalized Learning Suggestions</h1>
          <p className="text-muted-foreground">
            AI-powered insights to help you improve your programming English skills
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-8">
            {/* Analysis Summary */}
            {analysis && (
              <Card className="card-elegant p-8 bg-gradient-to-r from-primary/5 to-accent/5">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-3">Analysis Summary</h2>
                    <p className="text-lg text-foreground leading-relaxed mb-6">
                      {analysis.summary}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Recommendations */}
            {analysis && analysis.recommendations.length > 0 && (
              <Card className="card-elegant p-8">
                <div className="flex items-start gap-4 mb-6">
                  <TrendingUp className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <h2 className="text-2xl font-bold">Recommendations</h2>
                </div>
                <div className="space-y-4">
                  {analysis.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-secondary rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-bold">
                        {idx + 1}
                      </div>
                      <p className="text-foreground">{rec}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Focus Areas */}
            {analysis && analysis.focusAreas.length > 0 && (
              <Card className="card-elegant p-8">
                <div className="flex items-start gap-4 mb-6">
                  <Target className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <h2 className="text-2xl font-bold">Focus Areas</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analysis.focusAreas.map((area, idx) => (
                    <div key={idx} className="p-4 bg-secondary rounded-lg border border-border">
                      <p className="font-semibold text-foreground">{area}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Detailed Suggestions */}
            {suggestions && (
              <Card className="card-elegant p-8 bg-gradient-to-r from-accent/5 to-primary/5">
                <h2 className="text-2xl font-bold mb-6">Detailed Suggestions</h2>
                <div className="prose prose-sm max-w-none text-foreground">
                  <p className="whitespace-pre-wrap leading-relaxed">
                    {suggestions.suggestions}
                  </p>
                </div>
              </Card>
            )}

            {/* Call to Action */}
            <div className="text-center pt-8">
              <Button size="lg" className="gap-2">
                Start Practicing Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
