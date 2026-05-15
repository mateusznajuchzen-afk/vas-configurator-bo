import svgPaths from "./svg-rij7gju8v4";

export default function RadiobuttonLabel() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative size-full" data-name="Radiobutton + label">
      <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 size-[24px]" data-name="Controls/Radiobutton">
        <div className="relative shrink-0 size-[20px]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <circle cx="10" cy="10" fill="var(--fill-0, #222222)" id="Ellipse 20" r="10" />
          </svg>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[16px] top-1/2">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p26f6c1b0} fill="var(--fill-0, white)" id="Ellipse 21" />
          </svg>
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[8px] top-1/2">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
            <path d={svgPaths.pebe0d80} fill="var(--fill-0, #222222)" id="Ellipse 22" />
          </svg>
        </div>
      </div>
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">Radiobutton label</p>
    </div>
  );
}