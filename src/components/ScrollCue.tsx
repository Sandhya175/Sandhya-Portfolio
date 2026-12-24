export function ScrollCue() {
  return (
    <div className="flex flex-col items-center gap-2.5" aria-hidden="true">
      <span className="font-display text-[10px] tracking-[0.3em] text-[#A39BB9]">
        SCROLL TO EXPLORE
      </span>
      <div className="relative h-9 w-[1px] overflow-hidden bg-[#E9E5F5]/18">
        <div className="scroll-cue-pulse absolute top-0 left-0 h-4 w-full bg-[#8B5CF6]" />
      </div>
    </div>
  );
}
