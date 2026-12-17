import { useState } from "react";
import { HeaderProps } from "../utils/constants";
import { isMuted, setMuted } from "../lib/sound";
import ModeLever from "./ModeLever";
import StreakGauge from "./StreakGauge";
import { KingIcon, SoundIcon } from "./Icons";

// Brand, mode control, streak and sound. On phones the wordmark is visually hidden and the mode control takes a second,
// full-width row (its three tabs don't fit beside the streak and sound); below md (768px) the switch's label is visually
// hidden too (screen readers still get both).
const Header = ({ mode, onModeChange, streak }: HeaderProps) => {
  const [muted, setMutedState] = useState(isMuted)

  const toggleMuted = () => {
    setMuted(!muted)
    setMutedState(!muted)
  }

  return (
    <header className="site-header">
      <div className="mx-auto grid max-w-[78rem] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 px-3 py-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-4 sm:py-2.5 md:grid-cols-[1fr_auto_1fr] md:px-8 md:py-3">
        <h1 className="flex items-center gap-2.5">
          <KingIcon className="size-7 shrink-0 text-accent md:size-8" />
          <span className="font-display text-[1.375rem] leading-none text-fg max-sm:sr-only md:text-[1.5rem]">Checkmate</span>
        </h1>

        <div className="min-w-0 max-sm:col-span-full max-sm:row-start-2">
          <ModeLever mode={mode} onModeChange={onModeChange} />
        </div>

        <div className="flex items-center gap-2 justify-self-end sm:gap-4 md:gap-6">
          <StreakGauge streak={streak} />
          <label className="toggle">
            <input type="checkbox" role="switch" checked={!muted} onChange={toggleMuted} className="sr-only" />
            <span className="toggle-base" aria-hidden="true">
              <span className="toggle-bat" />
            </span>
            <SoundIcon on={!muted} className={`size-4 shrink-0 transition-colors duration-300 ${muted ? 'text-fg-subtle' : 'text-accent'}`} />
            <span className="text-[0.8125rem] font-medium text-fg-muted max-md:sr-only">Sound</span>
          </label>
        </div>
      </div>
    </header>
  )
}

export default Header;
