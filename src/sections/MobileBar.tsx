import { forwardRef } from 'react'
import { Icon } from '../components/Icon.tsx'
import { content } from '../content/index.ts'

type Props = { open: boolean; onOpen: () => void }

export const MobileBar = forwardRef<HTMLButtonElement, Props>(function MobileBar({ open, onOpen }, ref) {
  const { profile } = content
  return (
    <div className="mbar">
      <img src={profile.avatar} alt="" width={36} height={36} />
      <div>
        <small>{profile.role}</small>
        <b>
          {profile.name}
          <Icon name="badge" className="vf" label="Verified" />
        </b>
      </div>
      <button ref={ref} type="button" className="open" aria-label="Open menu" aria-controls="sb" aria-expanded={open} onClick={onOpen}>
        <Icon name="menu" />
      </button>
    </div>
  )
})
