export default function FooterGlobeMap() {
  return (
    <div className="flex items-center justify-center shrink-0">
      <img
        src="/assets/footer-globe-map.png"
        alt="Global delivery presence map"
        draggable={false}
        className="w-[220px] sm:w-[260px] h-auto block select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.22)]"
      />
    </div>
  );
}
