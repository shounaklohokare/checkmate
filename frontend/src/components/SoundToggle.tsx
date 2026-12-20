import { useState } from "react";
import { isMuted, setMuted } from "../lib/sound";
import { SoundIcon } from "./Icons";

// The sound switch. App mounts it in one place at a time (the header from 640px up, the phone drawer's top bar below
// that), so the state it reads on mount can't go stale.
const SoundToggle = () => {
  const [muted, setMutedState] = useState(isMuted)

  const toggleMuted = () => {
    setMuted(!muted)
    setMutedState(!muted)
  }

  return (
    <label className="toggle">
      <input type="checkbox" role="switch" checked={!muted} onChange={toggleMuted} className="sr-only" />
      <span className="toggle-base" aria-hidden="true">
        <span className="toggle-bat" />
      </span>
      <SoundIcon on={!muted} className={`size-4 shrink-0 transition-colors duration-300 ${muted ? 'text-fg-subtle' : 'text-accent'}`} />
      <span className="text-[0.8125rem] font-medium text-fg-muted max-md:sr-only">Sound</span>
    </label>
  )
}

export default SoundToggle;
