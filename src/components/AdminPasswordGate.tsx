import { FormEvent, useState } from 'react';
import { Lock, Eye, EyeOff, ArrowLeft, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { playSound } from '../utils/sound';

const ADMIN_PASSWORD = '123456789';

interface AdminPasswordGateProps {
  lang: Language;
  sound: boolean;
  onUnlock: () => void;
  onBack: () => void;
  onToast: (text: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

export function AdminPasswordGate({
  lang,
  sound,
  onUnlock,
  onBack,
  onToast,
}: AdminPasswordGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.trim() === ADMIN_PASSWORD) {
      setErrorMsg('');
      playSound('qrSuccess', sound);
      onToast(
        lang === 'ar' ? 'تم فتح الإعدادات وإدارة التطبيق' : 'Settings unlocked',
        'success'
      );
      onUnlock();
      return;
    }

    playSound('wrong', sound);
    const msg =
      lang === 'ar'
        ? 'كلمة المرور غير صحيحة، حاول مرة أخرى'
        : 'Incorrect password, please try again';
    setErrorMsg(msg);
    setPassword('');
    onToast(msg, 'error');
  };

  return (
    <section className="max-w-md mx-auto py-8 sm:py-12 animate-fade-up">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-[#D5E6E3] shadow-[0_14px_40px_rgba(15,42,39,0.08)] overflow-hidden"
      >
        <div className="h-1.5 w-full joy-ribbon" aria-hidden="true" />

        <div className="p-6 sm:p-8 space-y-6 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E0F5F1] text-[#0A8378] flex items-center justify-center">
            <Lock className="w-7 h-7" strokeWidth={2} />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F2A27]">
              {lang === 'ar'
                ? 'الإعدادات محمية بكلمة مرور'
                : 'Settings Are Protected'}
            </h1>
            <p className="text-sm text-[#45625E] leading-relaxed">
              {lang === 'ar'
                ? 'أدخل كلمة المرور للوصول إلى إدارة التطبيق والشعار والألعاب والأقسام.'
                : 'Enter the password to access app management, logo, games, and departments.'}
            </p>
          </div>

          <div className="space-y-2 text-start">
            <label
              htmlFor="admin-password-input"
              className="block text-xs font-bold text-[#0F2A27]"
            >
              {lang === 'ar' ? 'كلمة المرور' : 'Password'}
            </label>
            <div className="relative">
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                autoFocus
                dir="ltr"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="•••••••••"
                className={`w-full h-12 rounded-xl border-2 bg-[#F4FAF9] text-base font-mono tracking-widest text-[#0F2A27] focus:bg-white transition-colors ${
                  errorMsg
                    ? 'border-[#BE123C] focus:border-[#BE123C]'
                    : 'border-[#D5E6E3] focus:border-[#0A8378]'
                } ${lang === 'ar' ? 'pr-4 pl-11' : 'pl-4 pr-11'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword
                    ? lang === 'ar'
                      ? 'إخفاء كلمة المرور'
                      : 'Hide password'
                    : lang === 'ar'
                    ? 'إظهار كلمة المرور'
                    : 'Show password'
                }
                className={`absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-[#45625E] hover:text-[#0A8378] flex items-center justify-center cursor-pointer ${
                  lang === 'ar' ? 'left-2' : 'right-2'
                }`}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {errorMsg && (
              <p className="text-xs font-bold text-[#BE123C] pt-0.5" role="alert">
                {errorMsg}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0A8378] hover:bg-[#0F6A62] text-white text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>{lang === 'ar' ? 'دخول للإعدادات' : 'Unlock Settings'}</span>
            </button>

            <button
              type="button"
              onClick={onBack}
              className="w-full h-11 rounded-xl bg-[#F4FAF9] hover:bg-[#E0F5F1] text-[#45625E] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <BackIcon className="w-4 h-4" />
              <span>{lang === 'ar' ? 'العودة للتطبيق' : 'Back to App'}</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
