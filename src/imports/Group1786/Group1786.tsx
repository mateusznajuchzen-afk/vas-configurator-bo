import imgRectangle316 from "./600696725b7f76d0e76f778bf4047e71593c8610.png";

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 font-['Nunito:Bold',sans-serif] leading-[24px] ml-[284px] mt-0 relative row-1">Authorization</p>
      <p className="col-1 font-['Nunito:SemiBold',sans-serif] leading-[24px] ml-0 mt-0 relative row-1">Operation type</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 font-['Nunito:Bold',sans-serif] leading-[24px] ml-[284px] mt-0 relative row-1">Purchase</p>
      <p className="col-1 font-['Nunito:SemiBold',sans-serif] leading-[24px] ml-0 mt-0 relative row-1">Type</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 font-['Nunito:Bold',sans-serif] leading-[24px] ml-[284px] mt-0 relative row-1">4250</p>
      <p className="col-1 font-['Nunito:SemiBold',sans-serif] leading-[24px] ml-0 mt-0 relative row-1">Acquirer amount</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0">
      <p className="col-1 font-['Nunito:Bold',sans-serif] leading-[24px] ml-[284px] mt-0 relative row-1">EUR</p>
      <p className="col-1 font-['Nunito:SemiBold',sans-serif] leading-[24px] ml-0 mt-0 relative row-1">Acquirer currency</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start justify-center leading-[0] left-[21px] not-italic text-[#222] text-[18px] top-[14.83px] whitespace-nowrap">
      <Group />
      <Group1 />
      <Group2 />
      <Group3 />
    </div>
  );
}

export default function Group4() {
  return (
    <div className="relative size-full">
      <div className="absolute h-[177px] left-0 rounded-[4px] top-0 w-[880px]">
        <div aria-hidden="true" className="absolute bg-size-[32px_32px] bg-top-left inset-0 opacity-15 pointer-events-none rounded-[4px]" style={{ backgroundImage: `url('${imgRectangle316}')` }} />
      </div>
      <Frame />
    </div>
  );
}