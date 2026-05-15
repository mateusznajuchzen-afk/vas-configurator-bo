import svgPaths from "./svg-ijo29ohsbm";

export default function Frame() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative size-full">
      <div className="flex items-center justify-center relative shrink-0 size-[20px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="relative size-[20px]" data-name="chevron-down">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[5.863px] left-1/2 top-[calc(50%+0.93px)] w-[10px]" data-name="shape">
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5.86287">
                <path d={svgPaths.p1d6f2900} fill="var(--fill-0, #222222)" id="shape" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Nunito:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#222] text-[21px] whitespace-nowrap">Back to Event Transformer</p>
    </div>
  );
}