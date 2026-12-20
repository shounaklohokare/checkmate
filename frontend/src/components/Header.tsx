import { HeaderProps } from "../utils/constants";
import ModeLever from "./ModeLever";
import StreakGauge from "./StreakGauge";
import SoundToggle from "./SoundToggle";
import { KingIcon } from "./Icons";

// Brand, mode control, streak and sound in one row. On phones the wordmark is visually hidden and the sound switch sits
// in the drawer's top bar instead (showSound is false below 640px), so the three tabs fit beside the streak and the
// board keeps the height; the tabs may also shrink there, in equal columns so the thumb stays aligned, for long streaks
// and screens under 360px. Below md (768px) the switch's label is visually hidden (screen readers still get both).
const Header = ({ mode, onModeChange, streak, showSound }: HeaderProps) => {
  return (
    <header className="site-header">
      <div className="mx-auto grid max-w-[78rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 px-3 py-2 sm:gap-x-4 sm:px-4 sm:py-2.5 md:grid-cols-[1fr_auto_1fr] md:px-8 md:py-3">
        <h1 className="flex items-center gap-2.5">
          <KingIcon className="size-7 shrink-0 text-accent md:size-8" />
          <span className="font-display text-[1.375rem] leading-none text-fg max-sm:sr-only md:text-[1.5rem]">Checkmate</span>
        </h1>

        <div className="min-w-0 [&_.segmented]:max-sm:min-w-0 [&_.segmented]:max-sm:grid-cols-[repeat(var(--n),minmax(0,1fr))]">
          <ModeLever mode={mode} onModeChange={onModeChange} />
        </div>

        <div className="flex items-center gap-2 justify-self-end sm:gap-4 md:gap-6">
          <StreakGauge streak={streak} />
          {showSound && <SoundToggle />}
        </div>
      </div>
    </header>
  )
}

export default Header;
