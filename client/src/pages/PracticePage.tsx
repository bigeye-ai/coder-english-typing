import { useEffect, useState, useRef } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Volume2, SkipForward, Check, X } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import type { Vocabulary } from '../../../drizzle/schema';

interface PracticePageProps {
  categoryId: number;
  onBack: () => void;
}

interface PracticeStats {
  correct: number;
  incorrect: number;
  totalTime: number;
  currentWPM: number;
  accuracy: number;
}

export default function PracticePage({ categoryId, onBack }: PracticePageProps) {
  const { data: vocabularies, isLoading } = trpc.vocabulary.getByCategory.useQuery({
    categoryId,
  });

  const recordPracticeMutation = trpc.practice.recordPractice.useMutation();
  const updateProgressMutation = trpc.practice.updateProgress.useMutation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [stats, setStats] = useState<PracticeStats>({
    correct: 0,
    incorrect: 0,
    totalTime: 0,
    currentWPM: 0,
    accuracy: 0,
  });
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionStartTime] = useState(Date.now());
  const inputRef = useRef<HTMLInputElement>(null);

  const currentVocab = vocabularies?.[currentIndex];

  // Auto-play audio on vocabulary change
  useEffect(() => {
    if (currentVocab) {
      playAudio();
      inputRef.current?.focus();
    }
  }, [currentIndex, currentVocab]);

  const playAudio = async () => {
    if (!currentVocab) return;

    setIsPlaying(true);
    try {
      // Use Web Speech API for text-to-speech
      const utterance = new SpeechSynthesisUtterance(currentVocab.english);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    } catch (error) {
      console.error('Error playing audio:', error);
      setIsPlaying(false);
    }
  };

  const calculateAccuracy = (input: string, target: string): number => {
    const targetLower = target.toLowerCase();
    const inputLower = input.toLowerCase();

    if (inputLower === targetLower) return 100;

    let matches = 0;
    const minLength = Math.min(inputLower.length, targetLower.length);

    for (let i = 0; i < minLength; i++) {
      if (inputLower[i] === targetLower[i]) matches++;
    }

    return Math.round((matches / targetLower.length) * 100);
  };

  const calculateWPM = (timeMs: number): number => {
    if (timeMs === 0) return 0;
    const minutes = timeMs / 60000;
    const words = (currentIndex + 1) / 5; // Approximate words
    return Math.round(words / minutes);
  };

  const handleSubmit = async () => {
    if (!currentVocab || !userInput.trim()) return;

    const isCorrect = userInput.toLowerCase() === currentVocab.english.toLowerCase();
    const accuracy = calculateAccuracy(userInput, currentVocab.english);
    const elapsedTime = Date.now() - sessionStartTime;
    const wpm = calculateWPM(elapsedTime);

    setFeedback(isCorrect ? 'correct' : 'incorrect');

    // Update stats
    setStats((prev) => ({
      correct: isCorrect ? prev.correct + 1 : prev.correct,
      incorrect: !isCorrect ? prev.incorrect + 1 : prev.incorrect,
      totalTime: elapsedTime,
      currentWPM: wpm,
      accuracy: Math.round(
        ((prev.correct + (isCorrect ? 1 : 0)) /
          (prev.correct + prev.incorrect + 1)) *
          100
      ),
    }));

    // Record practice
    try {
      await recordPracticeMutation.mutateAsync({
        vocabularyId: currentVocab.id,
        categoryId,
        inputText: userInput,
        isCorrect: isCorrect ? 'correct' : 'incorrect',
        accuracy,
        typingSpeed: wpm,
        timeSpent: elapsedTime,
      });
    } catch (error) {
      console.error('Error recording practice:', error);
    }

    // Move to next word after delay
    setTimeout(async () => {
      if (currentIndex < (vocabularies?.length || 0) - 1) {
        setCurrentIndex(currentIndex + 1);
        setUserInput('');
        setFeedback(null);
      } else {
        // Session complete
        await updateProgressMutation.mutateAsync({
          categoryId,
          totalPracticed: stats.correct + stats.incorrect + 1,
          totalCorrect: stats.correct + (isCorrect ? 1 : 0),
          averageAccuracy: stats.accuracy,
          averageSpeed: wpm,
          lastPracticeDate: new Date(),
        });
      }
    }, 1500);
  };

  const handleSkip = () => {
    if (currentIndex < (vocabularies?.length || 0) - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserInput('');
      setFeedback(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!vocabularies || vocabularies.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No vocabularies available</p>
          <Button onClick={onBack} className="mt-4">
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / vocabularies.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-8">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">
              {currentIndex + 1} / {vocabularies.length}
            </div>
            <div className="w-48 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.correct}</div>
            <div className="text-xs text-muted-foreground">Correct</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.incorrect}</div>
            <div className="text-xs text-muted-foreground">Incorrect</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.currentWPM}</div>
            <div className="text-xs text-muted-foreground">WPM</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{stats.accuracy}%</div>
            <div className="text-xs text-muted-foreground">Accuracy</div>
          </Card>
        </div>

        {/* Main Practice Card */}
        <Card className="card-elegant p-12 mb-8">
          {currentVocab && (
            <div className="space-y-8">
              {/* English Word */}
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-4">
                  {currentVocab.english}
                </div>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={playAudio}
                  disabled={isPlaying}
                  className="gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  {isPlaying ? 'Playing...' : 'Play Audio'}
                </Button>
              </div>

              {/* Chinese Translation */}
              <div className="text-center py-8 border-t border-b border-border">
                <div className="text-2xl font-semibold text-foreground">
                  {currentVocab.chinese}
                </div>
                {currentVocab.exampleUsage && (
                  <p className="text-sm text-muted-foreground mt-2">
                    {currentVocab.exampleUsage}
                  </p>
                )}
              </div>

              {/* Input Area */}
              <div className="space-y-4">
                <label className="block text-sm font-medium">Type the English word:</label>
                <input
                  ref={inputRef}
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type here..."
                  className={`input-elegant ${
                    feedback === 'correct'
                      ? 'border-green-500 focus:ring-green-500'
                      : feedback === 'incorrect'
                      ? 'border-red-500 focus:ring-red-500'
                      : ''
                  }`}
                  disabled={feedback !== null}
                />

                {/* Feedback */}
                {feedback && (
                  <div
                    className={`flex items-center gap-2 p-4 rounded-lg ${
                      feedback === 'correct'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {feedback === 'correct' ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span>Correct! Well done.</span>
                      </>
                    ) : (
                      <>
                        <X className="w-5 h-5" />
                        <span>Incorrect. The correct answer is: {currentVocab.english}</span>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={handleSubmit}
                  disabled={!userInput.trim() || feedback !== null}
                  className="flex-1"
                >
                  Submit
                </Button>
                <Button
                  variant="outline"
                  onClick={handleSkip}
                  disabled={feedback !== null}
                  className="gap-2"
                >
                  <SkipForward className="w-4 h-4" />
                  Skip
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Example Code (if available) */}
        {currentVocab?.exampleCode && (
          <Card className="card-elegant p-6 bg-secondary">
            <h3 className="text-sm font-semibold mb-2">Example Code:</h3>
            <code className="text-sm text-foreground block p-3 bg-background rounded">
              {currentVocab.exampleCode}
            </code>
          </Card>
        )}
      </div>
    </div>
  );
}
