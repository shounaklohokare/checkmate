import { Mode, ModeLeverProps } from '../utils/constants'

const OPTIONS: { id: Mode; label: string }[] = [
  { id: 'daily', label: 'Daily' },
  { id: 'library', label: 'Library' },
  { id: 'random', label: 'Random' },
]

// A three-position segmented control with a sliding thumb. Underneath it is a plain radio group, so arrow keys and screen readers work as usual.
const ModeLever = ({ mode, onModeChange }: ModeLeverProps) => {
  return (
    <fieldset className="segmented" style={{ ['--n' as string]: OPTIONS.length, ['--i' as string]: OPTIONS.findIndex((o) => o.id === mode) }}>
      <legend className="sr-only">Mode</legend>
      <span className="segmented-thumb" aria-hidden="true" />
      {OPTIONS.map((o) => (
        <label key={o.id} className="segmented-option">
          <input
            type="radio"
            name="mode"
            value={o.id}
            checked={mode === o.id}
            onChange={() => onModeChange(o.id)}
            className="sr-only"
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  )
}

export default ModeLever
