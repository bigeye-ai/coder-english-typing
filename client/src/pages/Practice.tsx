import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { VOCABULARIES, CATEGORIES, getVocabulariesByCategory, getCategory } from '@/data/vocabularies';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Volume2, SkipForward } from 'lucide-react';
import { useLocation } from 'wouter';

interface PracticeRecord {
  vocabularyId: number;
  categoryId: number;
  isCorrect: boolean;
  accuracy: number;
  typingSpeed: number;
  timestamp: number;
}

export default function Practice() {
  const [, setLocation] = useLocation();
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [vocabularies, setVocabularies] = useState(VOCABULARIES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [stats, setStats] = useLocalStorage<PracticeRecord[]>('practice_stats', []);
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0, wpm: 0, accuracy: 0 });
  const [showResult, setShowResult] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const startTimeRef = useRef<number>(0);

  // 初始化练习
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cId = parseInt(params.get('categoryId') || '1');
    setCategoryId(cId);
    const vocabs = getVocabulariesByCategory(cId);
    setVocabularies(vocabs);
    setCurrentIndex(0);
    setInputValue('');
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  }, []);

  // 播放单词发音
  const playAudio = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(vocabularies[currentIndex]?.english);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
  };

  // 计算准确率
  const calculateAccuracy = (input: string, target: string): number => {
    if (target.length === 0) return 0;
    let matches = 0;
    for (let i = 0; i < Math.min(input.length, target.length); i++) {
      if (input[i] === target[i]) matches++;
    }
    return Math.round((matches / target.length) * 100);
  };

  // 计算 WPM
  const calculateWPM = (text: string, timeMs: number): number => {
    const minutes = timeMs / 60000;
    const words = text.split(' ').length;
    return Math.round(words / minutes) || 0;
  };

  // 提交答案
  const handleSubmit = () => {
    const current = vocabularies[currentIndex];
    const isCorrect = inputValue.trim().toLowerCase() === current.english.toLowerCase();
    const accuracy = calculateAccuracy(inputValue, current.english);
    const timeMs = Date.now() - startTimeRef.current;
    const wpm = calculateWPM(inputValue, timeMs);

    // 保存记录
    const record: PracticeRecord = {
      vocabularyId: current.id,
      categoryId: categoryId!,
      isCorrect,
      accuracy,
      typingSpeed: wpm,
      timestamp: Date.now(),
    };
    setStats([...stats, record]);

    // 更新会话统计
    setSessionStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      incorrect: prev.incorrect + (isCorrect ? 0 : 1),
      wpm: Math.round((prev.wpm * currentIndex + wpm) / (currentIndex + 1)),
      accuracy: Math.round((prev.accuracy * currentIndex + accuracy) / (currentIndex + 1)),
    }));

    // 显示结果
    setResultMessage(isCorrect ? '✓ Correct!' : `✗ Incorrect. The answer is: ${current.english}`);
    setShowResult(true);

    // 2秒后移到下一个单词
    setTimeout(() => {
      if (currentIndex < vocabularies.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setInputValue('');
        setShowResult(false);
        startTimeRef.current = Date.now();
        inputRef.current?.focus();
      } else {
        // 练习完成
        setShowResult(true);
        setResultMessage('🎉 Practice completed!');
      }
    }, 2000);
  };

  // 跳过
  const handleSkip = () => {
    if (currentIndex < vocabularies.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setInputValue('');
      setShowResult(false);
      startTimeRef.current = Date.now();
      inputRef.current?.focus();
    } else {
      setShowResult(true);
      setResultMessage('🎉 Practice completed!');
    }
  };

  // 返回首页
  const handleBack = () => {
    setLocation('/');
  };

  // 重新开始
  const handleRestart = () => {
    setCurrentIndex(0);
    setInputValue('');
    setShowResult(false);
    setSessionStats({ correct: 0, incorrect: 0, wpm: 0, accuracy: 0 });
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  };

  if (!categoryId || vocabularies.length === 0) {
    return <div>Loading...</div>;
  }

  const current = vocabularies[currentIndex];
  const category = getCategory(categoryId);
  const isCompleted = currentIndex >= vocabularies.length - 1 && showResult && resultMessage.includes('completed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-8">
      <div className="container max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" size="sm" onClick={handleBack} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="text-center">
            <h1 className="text-2xl font-bold">{category?.name}</h1>
            <p className="text-sm text-muted-foreground">
              {currentIndex + 1} / {vocabularies.length}
            </p>
          </div>
          <div className="w-16" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{sessionStats.correct}</div>
            <div className="text-xs text-muted-foreground">Correct</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{sessionStats.incorrect}</div>
            <div className="text-xs text-muted-foreground">Incorrect</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{sessionStats.wpm}</div>
            <div className="text-xs text-muted-foreground">WPM</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{sessionStats.accuracy}%</div>
            <div className="text-xs text-muted-foreground">Accuracy</div>
          </Card>
        </div>

        {/* Main Practice Card */}
        <Card className="card-elegant p-8 mb-8">
          {!isCompleted ? (
            <>
              {/* English Word */}
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-primary mb-4">{current.english}</div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={playAudio}
                  className="gap-2 mx-auto"
                >
                  <Volume2 className="w-4 h-4" />
                  Play Audio
                </Button>
              </div>

              {/* Chinese & Description */}
              <div className="bg-secondary rounded-lg p-6 mb-8 text-center">
                <div className="text-2xl font-semibold text-foreground mb-2">{current.chinese}</div>
                <p className="text-muted-foreground mb-3">{current.description}</p>
                <div className="bg-background rounded p-3 font-mono text-sm text-foreground">
                  {current.example}
                </div>
              </div>

              {/* Input Section */}
              <div className="space-y-4">
                <label className="block text-sm font-medium">Type the English word:</label>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !showResult) {
                      handleSubmit();
                    }
                  }}
                  placeholder="Type here..."
                  className="w-full px-4 py-3 border-2 border-primary rounded-lg focus:outline-none focus:border-primary"
                  disabled={showResult}
                />

                {/* Result Message */}
                {showResult && (
                  <div
                    className={`p-4 rounded-lg text-center font-semibold ${
                      resultMessage.includes('Correct')
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {resultMessage}
                  </div>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button
                    onClick={handleSubmit}
                    disabled={showResult || !inputValue.trim()}
                    className="flex-1"
                  >
                    Submit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleSkip}
                    disabled={showResult}
                    className="gap-2"
                  >
                    <SkipForward className="w-4 h-4" />
                    Skip
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Completion Screen */}
              <div className="text-center py-12">
                <div className="text-6xl mb-6">🎉</div>
                <h2 className="text-3xl font-bold mb-4">Practice Completed!</h2>
                <div className="grid grid-cols-2 gap-4 mb-8 max-w-xs mx-auto">
                  <div className="p-4 bg-green-100 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">{sessionStats.correct}</div>
                    <div className="text-sm text-green-600">Correct</div>
                  </div>
                  <div className="p-4 bg-red-100 rounded-lg">
                    <div className="text-2xl font-bold text-red-700">{sessionStats.incorrect}</div>
                    <div className="text-sm text-red-600">Incorrect</div>
                  </div>
                  <div className="p-4 bg-blue-100 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">{sessionStats.wpm}</div>
                    <div className="text-sm text-blue-600">WPM</div>
                  </div>
                  <div className="p-4 bg-purple-100 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">{sessionStats.accuracy}%</div>
                    <div className="text-sm text-purple-600">Accuracy</div>
                  </div>
                </div>
                <div className="flex gap-3 justify-center">
                  <Button onClick={handleRestart}>Practice Again</Button>
                  <Button variant="outline" onClick={handleBack}>
                    Back to Home
                  </Button>
                </div>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
