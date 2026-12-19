import React, { Component, ReactNode } from 'react';
import { RotateCcw, RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected runtime error',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // Log silently for browser console inspection without breaking UI
    console.error('PLAY STORE ErrorBoundary caught:', error, errorInfo);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  handleHardReset = async (): Promise<void> => {
    try {
      window.localStorage.removeItem('play_store_app_state_v2');
      window.localStorage.removeItem('play_store_admin_config_v4');
      window.localStorage.removeItem('play_store_admin_config_v3');
      window.localStorage.removeItem('play_store_admin_config_v2');
    } catch {
      // ignore storage restrictions
    }

    try {
      if ('caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // ignore cache/SW cleanup errors
    }

    window.location.replace(window.location.origin + '/');
  };

  render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center p-6 bg-[#F4FAF9] text-[#0F2A27]"
      >
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#D5E6E3] shadow-[0_14px_40px_rgba(15,42,39,0.08)] overflow-hidden">
          <div className="h-1.5 w-full joy-ribbon" aria-hidden="true" />
          <div className="p-7 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FEF4DA] text-[#D97706] flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-xl font-extrabold text-[#0F2A27]">
                حدث خطأ غير متوقع أثناء تشغيل التطبيق
              </h1>
              <p className="text-sm text-[#45625E] leading-relaxed">
                لا تقلق — بياناتك آمنة. اضغط إعادة التحميل أو استخدم زر الإصلاح السريع لإعادة فتح التطبيق بشكل سليم.
              </p>
              {this.state.errorMessage && (
                <p
                  dir="ltr"
                  className="text-xs font-mono text-[#64748B] bg-[#F4FAF9] rounded-xl px-3 py-2 break-words mt-2"
                >
                  {this.state.errorMessage}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 h-11 px-4 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>إعادة تحميل</span>
              </button>
              <button
                type="button"
                onClick={this.handleHardReset}
                className="flex-1 h-11 px-4 rounded-xl bg-[#E0F5F1] hover:bg-[#C6ECE5] text-[#0A8378] text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>إصلاح وفتح جديد</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
