export interface Vocabulary {
  id: number;
  english: string;
  chinese: string;
  description: string;
  example: string;
  categoryId: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Programming Keywords',
    slug: 'programming-keywords',
    description: 'Common programming language keywords and concepts',
  },
  {
    id: 2,
    name: 'GitHub Vocabulary',
    slug: 'github-vocabulary',
    description: 'Common terms used in GitHub and version control',
  },
  {
    id: 3,
    name: 'Error Messages',
    slug: 'error-messages',
    description: 'Common programming error messages and their meanings',
  },
];

export const VOCABULARIES: Vocabulary[] = [
  // Programming Keywords (Category 1)
  {
    id: 1,
    english: 'variable',
    chinese: '变量',
    description: 'A named storage location that holds a value',
    example: 'let name = "John";',
    categoryId: 1,
  },
  {
    id: 2,
    english: 'function',
    chinese: '函数',
    description: 'A reusable block of code',
    example: 'function greet() { return "Hello"; }',
    categoryId: 1,
  },
  {
    id: 3,
    english: 'loop',
    chinese: '循环',
    description: 'A control structure that repeats code',
    example: 'for (let i = 0; i < 10; i++) { }',
    categoryId: 1,
  },
  {
    id: 4,
    english: 'condition',
    chinese: '条件',
    description: 'A statement that tests if something is true',
    example: 'if (x > 5) { console.log("x is greater"); }',
    categoryId: 1,
  },
  {
    id: 5,
    english: 'array',
    chinese: '数组',
    description: 'A collection of elements',
    example: 'const numbers = [1, 2, 3, 4, 5];',
    categoryId: 1,
  },
  {
    id: 6,
    english: 'object',
    chinese: '对象',
    description: 'A collection of key-value pairs',
    example: 'const user = { name: "John", age: 30 };',
    categoryId: 1,
  },
  {
    id: 7,
    english: 'class',
    chinese: '类',
    description: 'A blueprint for creating objects',
    example: 'class Person { constructor(name) { this.name = name; } }',
    categoryId: 1,
  },
  {
    id: 8,
    english: 'method',
    chinese: '方法',
    description: 'A function that belongs to an object',
    example: 'user.getName();',
    categoryId: 1,
  },
  {
    id: 9,
    english: 'parameter',
    chinese: '参数',
    description: 'A variable in a function definition',
    example: 'function add(a, b) { return a + b; }',
    categoryId: 1,
  },
  {
    id: 10,
    english: 'return',
    chinese: '返回',
    description: 'To send a value back from a function',
    example: 'function getValue() { return 42; }',
    categoryId: 1,
  },
  {
    id: 11,
    english: 'import',
    chinese: '导入',
    description: 'To bring in code from another file',
    example: 'import React from "react";',
    categoryId: 1,
  },
  {
    id: 12,
    english: 'export',
    chinese: '导出',
    description: 'To make code available to other files',
    example: 'export default App;',
    categoryId: 1,
  },
  {
    id: 13,
    english: 'async',
    chinese: '异步',
    description: 'Code that runs without blocking',
    example: 'async function fetchData() { }',
    categoryId: 1,
  },
  {
    id: 14,
    english: 'await',
    chinese: '等待',
    description: 'To pause execution until a promise resolves',
    example: 'const data = await fetchData();',
    categoryId: 1,
  },
  {
    id: 15,
    english: 'promise',
    chinese: '承诺/期约',
    description: 'An object representing an async operation',
    example: 'new Promise((resolve, reject) => { })',
    categoryId: 1,
  },

  // GitHub Vocabulary (Category 2)
  {
    id: 16,
    english: 'repository',
    chinese: '仓库',
    description: 'A storage location for your project',
    example: 'Create a new repository on GitHub',
    categoryId: 2,
  },
  {
    id: 17,
    english: 'commit',
    chinese: '提交',
    description: 'A snapshot of your code changes',
    example: 'git commit -m "Add new feature"',
    categoryId: 2,
  },
  {
    id: 18,
    english: 'push',
    chinese: '推送',
    description: 'To send commits to a remote repository',
    example: 'git push origin main',
    categoryId: 2,
  },
  {
    id: 19,
    english: 'pull',
    chinese: '拉取',
    description: 'To fetch and merge changes from remote',
    example: 'git pull origin main',
    categoryId: 2,
  },
  {
    id: 20,
    english: 'branch',
    chinese: '分支',
    description: 'A separate line of development',
    example: 'git checkout -b feature/new-feature',
    categoryId: 2,
  },
  {
    id: 21,
    english: 'merge',
    chinese: '合并',
    description: 'To combine changes from different branches',
    example: 'git merge feature/new-feature',
    categoryId: 2,
  },
  {
    id: 22,
    english: 'fork',
    chinese: '分叉',
    description: 'To create a personal copy of a repository',
    example: 'Click the Fork button on GitHub',
    categoryId: 2,
  },
  {
    id: 23,
    english: 'pull request',
    chinese: '拉取请求',
    description: 'A request to merge your changes',
    example: 'Create a pull request to contribute',
    categoryId: 2,
  },
  {
    id: 24,
    english: 'clone',
    chinese: '克隆',
    description: 'To download a repository to your computer',
    example: 'git clone https://github.com/user/repo.git',
    categoryId: 2,
  },
  {
    id: 25,
    english: 'issue',
    chinese: '问题',
    description: 'A bug report or feature request',
    example: 'Open an issue to report a bug',
    categoryId: 2,
  },
  {
    id: 26,
    english: 'conflict',
    chinese: '冲突',
    description: 'When changes cannot be automatically merged',
    example: 'Resolve merge conflicts manually',
    categoryId: 2,
  },

  // Error Messages (Category 3)
  {
    id: 27,
    english: 'undefined',
    chinese: '未定义',
    description: 'A variable has been declared but not assigned a value',
    example: 'let x; console.log(x); // undefined',
    categoryId: 3,
  },
  {
    id: 28,
    english: 'null',
    chinese: '空值',
    description: 'An intentional absence of any object value',
    example: 'let x = null;',
    categoryId: 3,
  },
  {
    id: 29,
    english: 'error',
    chinese: '错误',
    description: 'Something went wrong during execution',
    example: 'Uncaught Error: Something went wrong',
    categoryId: 3,
  },
  {
    id: 30,
    english: 'exception',
    chinese: '异常',
    description: 'An error that occurs during program execution',
    example: 'try { } catch (exception) { }',
    categoryId: 3,
  },
  {
    id: 31,
    english: 'syntax error',
    chinese: '语法错误',
    description: 'Code that does not follow language rules',
    example: 'SyntaxError: Unexpected token',
    categoryId: 3,
  },
  {
    id: 32,
    english: 'reference error',
    chinese: '引用错误',
    description: 'Using a variable that does not exist',
    example: 'ReferenceError: x is not defined',
    categoryId: 3,
  },
  {
    id: 33,
    english: 'type error',
    chinese: '类型错误',
    description: 'Using a value of the wrong type',
    example: 'TypeError: Cannot read property of undefined',
    categoryId: 3,
  },
  {
    id: 34,
    english: 'stack overflow',
    chinese: '栈溢出',
    description: 'Too many recursive function calls',
    example: 'RangeError: Maximum call stack size exceeded',
    categoryId: 3,
  },
];

export function getVocabulariesByCategory(categoryId: number): Vocabulary[] {
  return VOCABULARIES.filter((v) => v.categoryId === categoryId);
}

export function getCategory(categoryId: number): Category | undefined {
  return CATEGORIES.find((c) => c.id === categoryId);
}
