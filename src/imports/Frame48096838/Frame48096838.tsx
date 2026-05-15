import svgPaths from "./svg-npr642s6ee";

function Frame() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[16px] items-center justify-center left-1/2 top-1/2 w-[264px]">
      <div className="relative shrink-0 size-[20px]" data-name="plus">
        <div className="absolute inset-[20%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path clipRule="evenodd" d={svgPaths.p31ce9100} fill="var(--fill-0, #4285F4)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Nunito:Bold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#4285f4] text-[16px] whitespace-nowrap">Add new campaign</p>
    </div>
  );
}

function ButtonMediumPrimary() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <Frame />
    </div>
  );
}

function ButtonMediumPrimary1() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <p className="absolute font-['Nunito:Bold',sans-serif] leading-[18px] left-0 not-italic right-0 text-[#4285f4] text-[16px] text-center top-[calc(50%-10px)]">Import</p>
    </div>
  );
}

function ButtonMediumPrimary2() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <p className="absolute font-['Nunito:Bold',sans-serif] leading-[18px] left-0 not-italic right-0 text-[#4285f4] text-[16px] text-center top-[calc(50%-10px)]">Export to CSV (2)</p>
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative size-full">
      <div className="h-[36px] relative shrink-0 w-[264px]" data-name="Button">
        <div className="absolute bg-white border-2 border-[#4285f4] border-solid inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
        <ButtonMediumPrimary />
      </div>
      <div className="h-[36px] relative shrink-0 w-[264px]" data-name="Button">
        <div className="absolute bg-white border-2 border-[#4285f4] border-solid inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
        <ButtonMediumPrimary1 />
      </div>
      <div className="h-[36px] relative shrink-0 w-[264px]" data-name="Button">
        <div className="absolute bg-white border-2 border-[#4285f4] border-solid inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
        <ButtonMediumPrimary2 />
      </div>
    </div>
  );
}