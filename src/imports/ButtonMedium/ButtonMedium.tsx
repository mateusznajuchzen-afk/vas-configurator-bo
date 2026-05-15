function ButtonMediumPrimary() {
  return (
    <div className="-translate-y-1/2 absolute h-[20px] left-0 overflow-clip right-0 top-1/2" data-name="Button medium primary">
      <p className="absolute font-['Nunito:Bold',sans-serif] leading-[18px] left-0 not-italic right-0 text-[16px] text-center text-white top-[calc(50%-10px)]">Button1</p>
    </div>
  );
}

export default function ButtonMedium() {
  return (
    <div className="relative size-full" data-name="button medium">
      <div className="absolute bg-[#ff6060] inset-0 rounded-[4px]" data-name="Rectangle Copy 4" />
      <ButtonMediumPrimary />
    </div>
  );
}