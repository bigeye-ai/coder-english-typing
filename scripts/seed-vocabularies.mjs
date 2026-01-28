import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const vocabularyData = {
  categories: [
    {
      name: 'Programming Keywords',
      slug: 'programming-keywords',
      description: 'Common programming language keywords and concepts',
      icon: 'Code',
      order: 1,
    },
    {
      name: 'GitHub Vocabulary',
      slug: 'github-vocabulary',
      description: 'Common terms used in GitHub and version control',
      icon: 'GitBranch',
      order: 2,
    },
    {
      name: 'Error Messages',
      slug: 'error-messages',
      description: 'Common programming error messages and their meanings',
      icon: 'AlertCircle',
      order: 3,
    },
  ],
  vocabularies: [
    // Programming Keywords
    {
      categorySlug: 'programming-keywords',
      english: 'variable',
      chinese: '变量',
      pronunciation: 'ˈvɛriəbəl',
      difficulty: 'beginner',
      exampleCode: 'let name = "John";',
      exampleUsage: 'A variable is a named storage location that holds a value.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'function',
      chinese: '函数',
      pronunciation: 'ˈfʌŋkʃən',
      difficulty: 'beginner',
      exampleCode: 'function greet() { return "Hello"; }',
      exampleUsage: 'A function is a reusable block of code.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'loop',
      chinese: '循环',
      pronunciation: 'luːp',
      difficulty: 'beginner',
      exampleCode: 'for (let i = 0; i < 10; i++) { }',
      exampleUsage: 'A loop repeats a block of code multiple times.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'conditional',
      chinese: '条件语句',
      pronunciation: 'kənˈdɪʃənəl',
      difficulty: 'beginner',
      exampleCode: 'if (x > 5) { console.log("Greater"); }',
      exampleUsage: 'A conditional statement executes code based on a condition.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'array',
      chinese: '数组',
      pronunciation: 'əˈreɪ',
      difficulty: 'beginner',
      exampleCode: 'let arr = [1, 2, 3, 4, 5];',
      exampleUsage: 'An array is a collection of elements stored in a single variable.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'object',
      chinese: '对象',
      pronunciation: 'ˈɑbdʒɛkt',
      difficulty: 'beginner',
      exampleCode: 'let obj = { name: "John", age: 30 };',
      exampleUsage: 'An object is a collection of key-value pairs.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'class',
      chinese: '类',
      pronunciation: 'klæs',
      difficulty: 'intermediate',
      exampleCode: 'class Person { constructor(name) { this.name = name; } }',
      exampleUsage: 'A class is a blueprint for creating objects.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'method',
      chinese: '方法',
      pronunciation: 'ˈmɛθəd',
      difficulty: 'intermediate',
      exampleCode: 'obj.method();',
      exampleUsage: 'A method is a function associated with an object.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'parameter',
      chinese: '参数',
      pronunciation: 'pəˈræmɪtər',
      difficulty: 'intermediate',
      exampleCode: 'function add(a, b) { return a + b; }',
      exampleUsage: 'Parameters are variables in a function definition.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'return',
      chinese: '返回',
      pronunciation: 'rɪˈtɜrn',
      difficulty: 'beginner',
      exampleCode: 'return result;',
      exampleUsage: 'Return statement exits a function and returns a value.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'import',
      chinese: '导入',
      pronunciation: 'ɪmˈpɔrt',
      difficulty: 'intermediate',
      exampleCode: 'import React from "react";',
      exampleUsage: 'Import statement loads a module or library.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'export',
      chinese: '导出',
      pronunciation: 'ɛkˈspɔrt',
      difficulty: 'intermediate',
      exampleCode: 'export default App;',
      exampleUsage: 'Export statement makes code available to other modules.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'async',
      chinese: '异步',
      pronunciation: 'ˈeɪsɪŋk',
      difficulty: 'advanced',
      exampleCode: 'async function fetchData() { }',
      exampleUsage: 'Async keyword enables asynchronous function execution.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'await',
      chinese: '等待',
      pronunciation: 'əˈweɪt',
      difficulty: 'advanced',
      exampleCode: 'const data = await fetch(url);',
      exampleUsage: 'Await keyword pauses execution until a promise resolves.',
    },
    {
      categorySlug: 'programming-keywords',
      english: 'promise',
      chinese: '承诺/期约',
      pronunciation: 'ˈprɑmɪs',
      difficulty: 'advanced',
      exampleCode: 'new Promise((resolve, reject) => { });',
      exampleUsage: 'A promise represents the eventual completion of an async operation.',
    },
    // GitHub Vocabulary
    {
      categorySlug: 'github-vocabulary',
      english: 'repository',
      chinese: '仓库',
      pronunciation: 'rɪˈpɑzɪtɔri',
      difficulty: 'beginner',
      exampleCode: 'git clone <repository-url>',
      exampleUsage: 'A repository is a storage location for project files.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'commit',
      chinese: '提交',
      pronunciation: 'kəˈmɪt',
      difficulty: 'beginner',
      exampleCode: 'git commit -m "Fix bug"',
      exampleUsage: 'A commit saves changes to the repository with a message.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'push',
      chinese: '推送',
      pronunciation: 'pʊʃ',
      difficulty: 'beginner',
      exampleCode: 'git push origin main',
      exampleUsage: 'Push uploads local commits to a remote repository.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'pull',
      chinese: '拉取',
      pronunciation: 'pʊl',
      difficulty: 'beginner',
      exampleCode: 'git pull origin main',
      exampleUsage: 'Pull downloads changes from a remote repository.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'branch',
      chinese: '分支',
      pronunciation: 'bræntʃ',
      difficulty: 'beginner',
      exampleCode: 'git branch feature-branch',
      exampleUsage: 'A branch is a separate line of development.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'merge',
      chinese: '合并',
      pronunciation: 'mɜrdʒ',
      difficulty: 'intermediate',
      exampleCode: 'git merge feature-branch',
      exampleUsage: 'Merge combines changes from one branch into another.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'fork',
      chinese: '分叉',
      pronunciation: 'fɔrk',
      difficulty: 'intermediate',
      exampleCode: 'Click fork button on GitHub',
      exampleUsage: 'Fork creates a personal copy of someone else\'s repository.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'pull request',
      chinese: '拉取请求',
      pronunciation: 'pʊl rɪˈkwɛst',
      difficulty: 'intermediate',
      exampleCode: 'Create a pull request to propose changes',
      exampleUsage: 'A pull request proposes changes to a repository.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'clone',
      chinese: '克隆',
      pronunciation: 'kloʊn',
      difficulty: 'beginner',
      exampleCode: 'git clone https://github.com/user/repo.git',
      exampleUsage: 'Clone creates a local copy of a remote repository.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'issue',
      chinese: '问题',
      pronunciation: 'ˈɪʃu',
      difficulty: 'beginner',
      exampleCode: 'Open an issue to report a bug',
      exampleUsage: 'An issue tracks bugs, features, or tasks.',
    },
    {
      categorySlug: 'github-vocabulary',
      english: 'conflict',
      chinese: '冲突',
      pronunciation: 'ˈkɑnflɪkt',
      difficulty: 'intermediate',
      exampleCode: 'Resolve merge conflicts',
      exampleUsage: 'A conflict occurs when changes cannot be automatically merged.',
    },
    // Error Messages
    {
      categorySlug: 'error-messages',
      english: 'syntax error',
      chinese: '语法错误',
      pronunciation: 'ˈsɪntæks ˈɛrər',
      difficulty: 'beginner',
      exampleCode: 'Missing semicolon or bracket',
      exampleUsage: 'A syntax error occurs when code violates language rules.',
    },
    {
      categorySlug: 'error-messages',
      english: 'undefined',
      chinese: '未定义',
      pronunciation: 'ʌnˈdɛfaɪnd',
      difficulty: 'beginner',
      exampleCode: 'console.log(variableThatDoesNotExist);',
      exampleUsage: 'Undefined means a variable has been declared but not assigned.',
    },
    {
      categorySlug: 'error-messages',
      english: 'null reference',
      chinese: '空引用',
      pronunciation: 'nʌl ˈrɛfərəns',
      difficulty: 'intermediate',
      exampleCode: 'Accessing property of null object',
      exampleUsage: 'A null reference error occurs when accessing null values.',
    },
    {
      categorySlug: 'error-messages',
      english: 'type error',
      chinese: '类型错误',
      pronunciation: 'taɪp ˈɛrər',
      difficulty: 'intermediate',
      exampleCode: 'Cannot read property of undefined',
      exampleUsage: 'A type error occurs when an operation is invalid for a type.',
    },
    {
      categorySlug: 'error-messages',
      english: 'runtime error',
      chinese: '运行时错误',
      pronunciation: 'ˈrʌntaɪm ˈɛrər',
      difficulty: 'intermediate',
      exampleCode: 'Error during program execution',
      exampleUsage: 'A runtime error occurs during program execution.',
    },
    {
      categorySlug: 'error-messages',
      english: 'stack overflow',
      chinese: '栈溢出',
      pronunciation: 'stæk ˈoʊvərfloʊ',
      difficulty: 'advanced',
      exampleCode: 'Infinite recursion',
      exampleUsage: 'Stack overflow occurs when recursion is too deep.',
    },
    {
      categorySlug: 'error-messages',
      english: 'memory leak',
      chinese: '内存泄漏',
      pronunciation: 'ˈmɛməri lik',
      difficulty: 'advanced',
      exampleCode: 'Unreleased memory references',
      exampleUsage: 'A memory leak occurs when memory is not properly released.',
    },
    {
      categorySlug: 'error-messages',
      english: 'timeout',
      chinese: '超时',
      pronunciation: 'ˈtaɪmaʊt',
      difficulty: 'intermediate',
      exampleCode: 'Operation took too long',
      exampleUsage: 'Timeout occurs when an operation exceeds time limit.',
    },
  ],
};

async function seedDatabase() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);

  try {
    console.log('Starting vocabulary seeding...');

    // Insert categories
    for (const category of vocabularyData.categories) {
      const [result] = await connection.execute(
        'INSERT INTO vocabulary_categories (name, slug, description, icon, `order`) VALUES (?, ?, ?, ?, ?)',
        [category.name, category.slug, category.description, category.icon, category.order]
      );
      console.log(`✓ Inserted category: ${category.name}`);
    }

    // Get category IDs
    const [categories] = await connection.execute('SELECT id, slug FROM vocabulary_categories');
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.slug] = cat.id;
    });

    // Insert vocabularies
    for (const vocab of vocabularyData.vocabularies) {
      const categoryId = categoryMap[vocab.categorySlug];
      await connection.execute(
        'INSERT INTO vocabularies (categoryId, english, chinese, pronunciation, difficulty, exampleCode, exampleUsage) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [
          categoryId,
          vocab.english,
          vocab.chinese,
          vocab.pronunciation,
          vocab.difficulty,
          vocab.exampleCode,
          vocab.exampleUsage,
        ]
      );
    }

    console.log(`✓ Inserted ${vocabularyData.vocabularies.length} vocabularies`);
    console.log('✓ Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    await connection.end();
  }
}

seedDatabase().catch(console.error);
