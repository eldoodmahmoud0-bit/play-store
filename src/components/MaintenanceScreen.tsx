export function MaintenanceScreen() {
  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center p-5 bg-[#F6F8F7] text-[#1E293B] text-center"
    >
      <main className="w-full max-w-[420px] bg-white px-6 py-8 rounded-[18px] border border-[#E2E8F0] shadow-[0_10px_25px_rgba(0,0,0,0.06)]">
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
      </main>
    </div>
  );
}
