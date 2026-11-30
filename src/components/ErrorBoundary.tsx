import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Đã xảy ra lỗi hiển thị không mong muốn.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101827] text-[#F4F0E7] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-xl border border-[#806744]/50 bg-[#171C29] p-8 text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-[#C6A15B] mx-auto" />
            <h2 className="font-museum text-2xl font-semibold text-[#F4F0E7]">
              Gián đoạn kết nối trưng bày
            </h2>
            <p className="text-sm text-[#F4F0E7]/80 leading-relaxed break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C6A15B] hover:bg-[#d9b872] text-[#101827] font-semibold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Tải lại HISTORY QUEST
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
