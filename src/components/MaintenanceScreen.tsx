import { useState } from 'react';

const MAINTENANCE_IMAGE =
  './assets/aistudio/Gemini_Generated_Image_e6b1f614d7298dd9_558839f4.jpeg';

export function MaintenanceScreen() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 bg-[#F2F7F6]"
    >
      <main className="w-full max-w-[540px] flex items-center justify-center">
        {!imgFailed ? (
          <img
            src={MAINTENANCE_IMAGE}
            alt="PLAY STORE — التطبيق متوقف مؤقتاً للتحديث — حقوق النشر © 2027 شركة Smartek / Mahmoud"
            onError={() => setImgFailed(true)}
            className="w-full h-auto max-h-[94vh] object-contain rounded-3xl shadow-[0_18px_48px_rgba(15,42,39,0.14)] border border-[#D5E6E3] bg-white"
          />
        ) : (
          <div className="w-full max-w-[420px] bg-white px-6 py-8 rounded-[18px] border border-[#D5E6E3] shadow-[0_10px_25px_rgba(0,0,0,0.06)] text-center">
            <h1 className="m-0 mb-2.5 text-2xl font-extrabold text-[#2A6F68]">
              PLAY STORE
            </h1>
            <p className="m-0 text-[15px] leading-relaxed text-[#64748B]">
              التطبيق متوقف مؤقتاً للتحديث والصيانة.
              <br />
              سنعود إليكم قريباً بتجربة أفضل!
            </p>
            <div className="inline-block mt-4 bg-[#E9F3F1] text-[#2A6F68] px-3.5 py-1.5 rounded-full text-[13px] font-bold">
              © شركة Smartek / Mahmoud 2027
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
