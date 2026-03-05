'use client';

import { useState } from 'react';
import { useCoAgent } from '@copilotkit/react-core';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

// 审查结果数据结构
interface ReviewResult {
  overall: string;
  score: number;
  issues: Issue[];
  suggestions: Suggestion[];
}

interface Issue {
  severity: 'error' | 'warning' | 'info';
  line?: number;
  message: string;
  suggestion?: string;
}

interface Suggestion {
  title: string;
  description: string;
  code?: string;
}

export function CodeReviewer() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('typescript');
  const [isReviewing, setIsReviewing] = useState(false);
  const [showReport, setShowReport] = useState(false);

  // 使用 CoAgent 管理审查状态
  const { state, setState } = useCoAgent<ReviewResult>({
    name: 'code_reviewer',
    initialState: {
      overall: '',
      score: 0,
      issues: [],
      suggestions: [],
    },
  });

  // 处理代码审查
  const handleReview = async () => {
    if (!code.trim()) {
      alert('请输入代码！');
      return;
    }

    setIsReviewing(true);
    setShowReport(false);

    try {
      // TODO: 调用 CopilotKit Agent 进行代码审查
      // Agent 会调用 Groq/Gemini API 分析代码
      console.log('审查代码:', code);
      
      // 模拟审查结果（实际由 Agent 生成）
      setTimeout(() => {
        setState({
          overall: '代码整体质量良好，但有一些改进空间。',
          score: 75,
          issues: [
            {
              severity: 'warning',
              line: 5,
              message: '变量命名不够清晰',
              suggestion: '使用更具描述性的变量名',
            },
            {
              severity: 'info',
              message: '可以添加类型定义',
              suggestion: '为函数参数和返回值添加类型注解',
            },
          ],
          suggestions: [
            {
              title: '添加错误处理',
              description: '考虑添加 try-catch 块处理潜在异常',
              code: `try {
  // 你的代码
} catch (error) {
  console.error('Error:', error);
}`,
            },
          ],
        });
        setShowReport(true);
        setIsReviewing(false);
      }, 1500);
    } catch (error) {
      console.error('审查失败:', error);
      setIsReviewing(false);
      alert('审查失败，请重试');
    }
  };

  // 示例代码模板
  const loadExample = () => {
    setCode(`function fetchData(url) {
  return fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      return data;
    });
}

const result = fetchData('https://api.example.com/data');
console.log(result);`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 左侧：代码输入 */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-white">📝 代码输入</h2>
            <div className="flex gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-700 text-white px-3 py-1 rounded-lg text-sm outline-none"
              >
                <option value="typescript">TypeScript</option>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="go">Go</option>
              </select>
              <button
                onClick={loadExample}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                加载示例
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="粘贴你的代码到这里..."
            className="w-full h-80 bg-gray-900 text-gray-100 font-mono text-sm p-4 rounded-lg outline-none resize-none border border-gray-700 focus:border-blue-500"
          />

          <button
            onClick={handleReview}
            disabled={isReviewing || !code.trim()}
            className="mt-4 w-full py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isReviewing ? '🔍 审查中...' : '🚀 开始审查'}
          </button>
        </div>

        {/* 右侧：审查报告 */}
        <div className="bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold text-white mb-4">📊 审查报告</h2>

          {!showReport ? (
            <div className="h-80 flex items-center justify-center text-gray-500">
              {isReviewing ? (
                <div className="text-center">
                  <div className="animate-spin text-4xl mb-2">⚙️</div>
                  <p>AI 正在分析代码...</p>
                </div>
              ) : (
                <p>点击"开始审查"生成报告</p>
              )}
            </div>
          ) : (
            <div className="h-80 overflow-y-auto space-y-4">
              {/* 总体评分 */}
              <div className="bg-gray-900 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">总体评价</span>
                  <span className={`text-2xl font-bold ${
                    state.score >= 80 ? 'text-green-400' :
                    state.score >= 60 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {state.score}/100
                  </span>
                </div>
                <p className="text-gray-300 text-sm">{state.overall}</p>
              </div>

              {/* 问题列表 */}
              {state.issues.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">发现的问题</h3>
                  <div className="space-y-2">
                    {state.issues.map((issue, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border-l-4 ${
                          issue.severity === 'error' ? 'border-red-500 bg-red-900/20' :
                          issue.severity === 'warning' ? 'border-yellow-500 bg-yellow-900/20' :
                          'border-blue-500 bg-blue-900/20'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded ${
                            issue.severity === 'error' ? 'bg-red-500 text-white' :
                            issue.severity === 'warning' ? 'bg-yellow-500 text-black' :
                            'bg-blue-500 text-white'
                          }`}>
                            {issue.severity.toUpperCase()}
                          </span>
                          {issue.line && (
                            <span className="text-xs text-gray-500">第 {issue.line} 行</span>
                          )}
                        </div>
                        <p className="text-gray-300 text-sm">{issue.message}</p>
                        {issue.suggestion && (
                          <p className="text-gray-500 text-xs mt-1">💡 {issue.suggestion}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 改进建议 */}
              {state.suggestions.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">💡 改进建议</h3>
                  {state.suggestions.map((suggestion, idx) => (
                    <div key={idx} className="bg-gray-900 rounded-lg p-3 mb-2">
                      <h4 className="font-medium text-gray-200 mb-1">{suggestion.title}</h4>
                      <p className="text-gray-400 text-sm mb-2">{suggestion.description}</p>
                      {suggestion.code && (
                        <SyntaxHighlighter
                          language="typescript"
                          style={vscDarkPlus}
                          customStyle={{ borderRadius: '6px', fontSize: '12px' }}
                        >
                          {suggestion.code}
                        </SyntaxHighlighter>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
