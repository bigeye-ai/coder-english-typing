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

const CATEGORY_NAMES_CN = {
  1: '编程关键词',
  2: 'GitHub 词汇',
  3: '报错信息',
  4: 'AI 编程',
  5: '提示词工程',
};

const CATEGORY_DESCRIPTIONS_CN = {
  1: '学习常见编程语言的基础术语',
  2: '掌握版本控制和协作开发的关键词汇',
  3: '理解常见编程错误的英文表达',
  4: '学习机器学习和深度学习的专业术语',
  5: '掌握 AI 提示词的相关概念',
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
        <h1 className="text-5xl font-bold gradient-text mb-4">程序员英语打字练习</h1>
        <p className="text-xl text-muted-foreground mb-2">
          通过实战打字练习掌握编程领域的英文术语
        </p>
        <p className="text-lg text-muted-foreground">
          为初中生、高中生和大专生量身定制的英语学习平台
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
              <h2 className="text-2xl font-bold mb-2">{CATEGORY_NAMES_CN[category.id as keyof typeof CATEGORY_NAMES_CN]}</h2>
              <p className="text-muted-foreground mb-6 flex-1">{CATEGORY_DESCRIPTIONS_CN[category.id as keyof typeof CATEGORY_DESCRIPTIONS_CN]}</p>
              <Button
                onClick={() => handleStartPractice(category.id)}
                className="w-full"
              >
                开始练习
              </Button>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="card-elegant p-8 bg-gradient-to-r from-primary/5 to-accent/5">
          <h2 className="text-2xl font-bold mb-6">欢迎来到程序员英语！</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">64+</div>
              <p className="text-muted-foreground">精选词汇</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5</div>
              <p className="text-muted-foreground">专业分类</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">∞</div>
              <p className="text-muted-foreground">学习潜力</p>
            </div>
          </div>
          <p className="text-foreground mt-8 leading-relaxed">
            这个平台专门为想学编程但英语基础薄弱的学生设计。我们精选了编程领域最常用的 64+ 英文词汇，通过实时打字练习、语音朗读和速度测试，帮助您快速掌握编程英语。无需登录，打开即用，所有数据保存在本地浏览器，完全隐私。立即开始练习，提升您的编程英语水平！
          </p>
        </Card>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">🔊 智能语音朗读</h3>
            <p className="text-muted-foreground">
              每个单词都配有原生英文发音，帮助您学习正确的发音，建立英文思维。
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">⚡ 打字速度测试</h3>
            <p className="text-muted-foreground">
              实时计算您的打字速度（WPM）和准确率，让您清楚地看到进度。
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">💾 本地数据保存</h3>
            <p className="text-muted-foreground">
              无需登录，所有练习数据保存在本地浏览器，完全隐私，关闭后数据仍保留。
            </p>
          </Card>
          <Card className="card-elegant p-6">
            <h3 className="text-lg font-bold mb-3">📊 进度统计</h3>
            <p className="text-muted-foreground">
              详细的统计数据帮助您了解学习成果，追踪进度，持续改进。
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
