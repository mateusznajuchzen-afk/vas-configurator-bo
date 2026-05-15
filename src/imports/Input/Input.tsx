import svgPaths from "./svg-qdnp5lrl5i";

function Frame() {
  return (
    <div className="absolute bg-white content-stretch flex items-center left-[14px] px-[2px] top-[-9px]">
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#888] text-[12px] whitespace-nowrap">Label</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[5px] top-[5px]">
      <div className="absolute bg-[#222] content-stretch flex gap-[4px] items-center left-[5px] pl-[6px] pr-[4px] py-[3px] rounded-[4px] top-[5px]" data-name="chips">
        <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Text</p>
        <div className="relative shrink-0 size-[20px]" data-name="clear">
          <div className="absolute inset-[17.39%_17.39%_17.38%_17.38%]" data-name="shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.045 13.0454">
              <path d={svgPaths.p36a76c00} fill="var(--fill-0, white)" id="shape" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#222] content-stretch flex gap-[4px] items-center left-[78px] pl-[6px] pr-[4px] py-[3px] rounded-[4px] top-[5px]" data-name="chips">
        <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Text</p>
        <div className="relative shrink-0 size-[20px]" data-name="clear">
          <div className="absolute inset-[17.39%_17.39%_17.38%_17.38%]" data-name="shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.045 13.0454">
              <path d={svgPaths.p36a76c00} fill="var(--fill-0, white)" id="shape" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#222] content-stretch flex gap-[4px] items-center left-[151px] pl-[6px] pr-[4px] py-[3px] rounded-[4px] top-[5px]" data-name="chips">
        <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">Text</p>
        <div className="relative shrink-0 size-[20px]" data-name="clear">
          <div className="absolute inset-[17.39%_17.39%_17.38%_17.38%]" data-name="shape">
            <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.045 13.0454">
              <path d={svgPaths.p36a76c00} fill="var(--fill-0, white)" id="shape" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Input() {
  return (
    <div className="relative size-full" data-name="Input">
      <div className="absolute border border-[#ccc] border-solid inset-0 opacity-80 rounded-[4px]" data-name="Rectangle" />
      <Frame />
      <Group />
    </div>
  );
}