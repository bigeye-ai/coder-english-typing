import { useAuth } from '@/_core/hooks/useAuth';
import { trpc } from '@/lib/trpc';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Target, Zap } from 'lucide-react';

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const { data: categories } = trpc.vocabulary.getCategories.useQuery();
  const { data: weakAreas } = trpc.practice.getWeakAreas.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  // Prepare data for charts
  const chartData = categories?.map((cat) => ({
    id: cat.id,
    name: cat.name,
    practiced: 0,
    correct: 0,
    accuracy: 0,
    speed: 0,
  })) || [];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Please log in to view your dashboard</p>
        </Card>
      </div>
    );
  }

  const totalPracticed = chartData.reduce((sum, cat) => sum + cat.practiced, 0);
  const avgAccuracy = chartData.length > 0
    ? Math.round(chartData.reduce((sum, cat) => sum + cat.accuracy, 0) / chartData.length)
    : 0;
  const avgSpeed = chartData.length > 0
    ? Math.round(chartData.reduce((sum, cat) => sum + cat.speed, 0) / chartData.length)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Learning Dashboard</h1>
          <p className="text-muted-foreground">
            Track your progress and improve your programming English skills
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="card-elegant p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Practiced</p>
                <p className="text-3xl font-bold">{totalPracticed}</p>
              </div>
              <Target className="w-8 h-8 text-primary opacity-50" />
            </div>
          </Card>

          <Card className="card-elegant p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Accuracy</p>
                <p className="text-3xl font-bold">{avgAccuracy}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600 opacity-50" />
            </div>
          </Card>

          <Card className="card-elegant p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Speed</p>
                <p className="text-3xl font-bold">{avgSpeed} WPM</p>
              </div>
              <Zap className="w-8 h-8 text-accent opacity-50" />
            </div>
          </Card>
        </div>

        {/* Category Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Bar Chart */}
          <Card className="card-elegant p-6">
            <h2 className="text-xl font-bold mb-4">Practice by Category</h2>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="practiced" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-muted-foreground">
                No data yet
              </div>
            )}
          </Card>

          {/* Accuracy Chart */}
          <Card className="card-elegant p-6">
            <h2 className="text-xl font-bold mb-4">Accuracy by Category</h2>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-muted-foreground">
                No data yet
              </div>
            )}
          </Card>
        </div>

        {/* Weak Areas */}
        {weakAreas && weakAreas.length > 0 && (
          <Card className="card-elegant p-6">
            <h2 className="text-xl font-bold mb-4">Areas for Improvement</h2>
            <div className="space-y-3">
              {weakAreas.slice(0, 5).map((area, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                  <div>
                    <p className="font-medium">Vocabulary #{area.vocabularyId}</p>
                    <p className="text-sm text-muted-foreground">
                      Incorrect attempts: {area.incorrectCount}
                    </p>
                  </div>
                  <Button size="sm" variant="outline">
                    Practice
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
