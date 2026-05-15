import svgPaths from "./svg-pnbkj3ns1l";

function Frame() {
  return <div className="overflow-clip relative shrink-0 size-[28px]" />;
}

function Title() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-[796px]" data-name="title">
      <p className="font-['Nunito:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#222] text-[24px] whitespace-nowrap">Details</p>
      <Frame />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Group">
          <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          <g id="Group_2">
            <path d={svgPaths.p39a53400} fill="var(--fill-0, #0052B4)" id="Vector_2" />
          </g>
          <g id="Group_3">
            <path d={svgPaths.pb003b00} fill="var(--fill-0, #D80027)" id="Vector_3" />
            <path d={svgPaths.p7bc3100} fill="var(--fill-0, #D80027)" id="Vector_4" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <Group3 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <Group2 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-0" data-name="Group">
      <Group1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Flags">
        <Group />
      </div>
      <p className="font-['Nunito:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px] whitespace-nowrap">301</p>
    </div>
  );
}

function Statuses() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0" data-name="Statuses">
      <Frame1 />
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-name="item1">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px] w-[256px]">Tenant ID</p>
      <Statuses />
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Currency</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">EUR</p>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item1">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Provider</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">Example</p>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Account type</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">Local</p>
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">BIC</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">123456789011</p>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Routing code</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">TBC</p>
    </div>
  );
}

function Item6() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Routing code type</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">TBC</p>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Country code</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">PLN</p>
    </div>
  );
}

function Item8() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Condition</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">MDAQ_CONDITION</p>
    </div>
  );
}

function Item9() {
  return (
    <div className="content-stretch flex gap-[24px] items-start leading-[24px] not-italic relative shrink-0 text-[#222] text-[16px]" data-name="item2">
      <p className="font-['Nunito:SemiBold',sans-serif] h-[24px] relative shrink-0 w-[256px]">Priority</p>
      <p className="font-['Nunito:Regular',sans-serif] h-[24px] relative shrink-0 w-[552px]">TBC</p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[796px]" data-name="content">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
      <Item4 />
      <Item5 />
      <Item6 />
      <Item7 />
      <Item8 />
      <Item9 />
    </div>
  );
}

export default function ElevationForDetailsV() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_2px_0.5px_rgba(34,34,34,0.3)] flex flex-col gap-[32px] items-start p-[32px] relative rounded-[4px] size-full" data-name="elevation for details v2">
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Title />
      <Content />
    </div>
  );
}