function ButtonMediumPrimary() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <p className="absolute font-['Nunito:Bold',sans-serif] leading-[18px] left-0 not-italic right-0 text-[#4285f4] text-[16px] text-center top-[calc(50%-10px)]">Cancel</p>
    </div>
  );
}

function ButtonMediumPrimary1() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <p className="absolute font-['Nunito:Bold',sans-serif] leading-[18px] left-0 not-italic right-0 text-[16px] text-center text-white top-[calc(50%-10px)]">Add</p>
    </div>
  );
}

export default function ComponentDrawerFooter() {
  return (
    <div className="bg-white content-stretch flex gap-[24px] items-center justify-end p-[40px] relative size-full" data-name="Component / Drawer / Footer">
      <div className="h-[36px] relative shrink-0 w-[184px]" data-name="Button">
        <div className="absolute bg-white border-2 border-[#4285f4] border-solid inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
        <ButtonMediumPrimary />
      </div>
      <div className="h-[36px] opacity-40 relative shrink-0 w-[184px]" data-name="Button">
        <div className="absolute bg-[#4285f4] inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
        <ButtonMediumPrimary1 />
      </div>
    </div>
  );
}