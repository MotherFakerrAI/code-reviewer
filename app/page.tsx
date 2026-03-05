'use client';

import { CopilotKit } from '@copilotkit/react-core';
import { CopilotPopup } from '@copilotkit/react-ui';
import { CodeReviewer } from '@/components/CodeReviewer';
import '@copilotkit/react-ui/styles.css';

export default function Home() {
  return (
    <CopilotKit
      runtimeUrl="https://api.cloud.copilotkit.ai/copilotkit/v1"
      publicApiKey={process.env.NEXT_PUBLIC_COPILOTKIT_API_KEY || ''}
    >
      <main className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-2">
              👨‍💻 代码审查助手
            </h1>
            <p className="text-gray-400">
              上传代码，AI 帮你审查并生成可视化报告
            </p>
          </header>

          {/* Code Reviewer */}
          <CodeReviewer />
        </div>
      </main>

      {/* Copilot Popup Chat */}
      <CopilotPopup
        defaultOpen={true}
        clickOutsideToClose={false}
        className="copilot-popup"
      />
    </CopilotKit>
  );
}
