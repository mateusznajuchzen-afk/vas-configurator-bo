import svgPaths from "./svg-0tvxbjdc9y";

function TextContainer() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Text container">
      <p className="font-['Nunito:SemiBold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">Checkbox label</p>
    </div>
  );
}

export default function CheckboxLabel() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[2px] py-[4px] relative size-full" data-name="Checkbox + label">
      <div className="relative shrink-0 size-[20px]" data-name="Controls/Checkbox">
        <div className="absolute bg-[#222] border-2 border-[#222] border-solid inset-0 rounded-[4px]" data-name="Rectangle" />
        <div className="absolute bottom-[30%] left-1/4 right-[20%] top-[30%]" data-name="tick">
          <div className="absolute inset-[-12.5%_-9.09%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 10">
              <path d={svgPaths.p352ad220} id="tick" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
      <TextContainer />
    </div>
  );
}