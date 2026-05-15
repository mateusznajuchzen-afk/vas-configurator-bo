function Frame() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">Toggle label</p>
    </div>
  );
}

export default function ToggleLabel() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[2px] py-[4px] relative size-full" data-name="Toggle + label">
      <div className="h-[22px] relative shrink-0 w-[34px]" data-name="Controls/Toggle">
        <div className="absolute bg-white border-2 border-[#222] border-solid inset-0 rounded-[100px]" />
        <div className="absolute inset-[18.18%_47.06%_18.18%_11.76%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <circle cx="7" cy="7" id="Ellipse 1" r="6" stroke="var(--stroke-0, #222222)" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <Frame />
    </div>
  );
}