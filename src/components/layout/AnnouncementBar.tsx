const ANNOUNCEMENTS = [
  'HAND-EMBROIDERED IN SMALL BATCHES',
  'COMPLIMENTARY SHIPPING ABOVE ₹1,999',
  'USE CODE TRISHEYA10 FOR 10% OFF',
  'SAME-DAY EXPRESS DISPATCH IN METRO CITIES',
  'ATELIER PRIVILEGE: ATELIER15 ABOVE ₹2,499',
];

export function AnnouncementBar() {
  return (
    <div className="relative overflow-hidden border-b border-[#B39458]/30 bg-[#103222] py-2 text-[#F7F3EA]">
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.26em]">
        {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-10">
            <span>{text}</span>
            <span className="text-[#B39458]" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
