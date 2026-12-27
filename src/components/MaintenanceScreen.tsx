import { useState } from 'react';

const MAINTENANCE_IMAGE =
  './assets/aistudio/Gemini_Generated_Image_6a6f158e7467b0b5_b468a080.jpeg';

export function MaintenanceScreen() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 bg-gradient-to-br from-[#063631] via-[#0B5A53] to-[#0E7A70]"
    >
      <main className="w-full max-w-[540px] flex items-center justify-center">
        {!imgFailed ? (
          <img
            src={MAINTENANCE_IMAGE}
            alt="التطبيق متوقف مؤقتاً للتحديث — بالتعاون مع البنك الأهلي المصري — حقوق النشر © 2027 شركة Smartek / Mahmoud"
            onError={() => setImgFailed(true)}
            className="w-full h-auto max-h-[94vh] object-contain rounded-3xl shadow-[0_24px_60px_rgba(0,0,0,0.38)]"
          />
        ) : (
          <div className="w-full max-w-[420px] bg-white px-6 py-8 rounded-[18px] border border-[#D5E6E3] shadow-[0_10px_25px_rgba(0,0,0,0.12)] text-center space-y-3">
            <h1 className="m-0 text-2xl font-extrabold text-[#0A8378]">
              PLAY STORE
            </h1>
            <p className="m-0 text-[15px] leading-relaxed text-[#45625E]">
              التطبيق متوقف مؤقتاً للتحديث والصيانة.
              <br />
              سنعود إليكم قريباً بتجربة أفضل!
            </p>
            <div className="pt-2 text-xs font-bold text-[#0F2A27]">
              © شركة Smartek / Mahmoud 2027 — بالتعاون مع البنك الأهلي المصري — جميع الحقوق محفوظة
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
