function Tab() {
  return (
    <div className="content-stretch flex h-[24px] items-start relative shrink-0" data-name="tab">
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">ETS Routing</p>
    </div>
  );
}

function Subtab() {
  return (
    <div className="content-stretch flex h-[24px] items-start relative shrink-0" data-name="Subtab">
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">ETS settings</p>
    </div>
  );
}

function Tab1() {
  return (
    <div className="content-stretch flex h-[24px] items-start relative shrink-0 w-full" data-name="tab">
      <p className="font-['Nunito:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#4285f4] text-[16px] whitespace-nowrap">Audit log</p>
    </div>
  );
}

export default function Subtabs() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative size-full" data-name="subtabs">
      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="subtab">
        <Tab />
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="subtab">
        <Subtab />
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[70px]" data-name="subtab">
        <Tab1 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-2px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70 2">
              <line id="Line 1" stroke="var(--stroke-0, #4285F4)" strokeWidth="2" x2="70" y1="1" y2="1" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}