"use client";

export default function AppBackground() {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-[#0a0a0a]">
       <div className="bg-colorful absolute inset-0 opacity-40"></div>
       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]"></div>
    </div>
  );
}
