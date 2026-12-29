import { Exhaustive } from '@/content'
import { useDrawer } from '@/components/layout/drawer-context'
import { Menu } from 'lucide-react'
import { SkillsSelectControl } from './skills-select-control.component'
import { ToggleControl } from './toggle-control.component'
import { useControlsContext } from './use-controls-context'

export function ControlPanel() {
  const controls = useControlsContext()
  const { isOpen, open } = useDrawer()
  return (
    <aside className='control-panel web-only'>
      <button
        className='menu-button icon-button'
        onClick={open}
        aria-label='Open menu'
        aria-expanded={isOpen}
        aria-controls='sidebar'
      >
        <Menu size={20} />
      </button>
      <ToggleControl
        id='exhaustive-mode'
        label='Detailed view:'
        checked={controls.exhaustive === Exhaustive.exhaustive}
        onCheckedChange={checked =>
          controls.setExhaustive(
            checked ? Exhaustive.exhaustive : Exhaustive.minimal
          )
        }
      />
      <div className='control'>
        <label htmlFor='position'>Position:</label>
        <input
          type='text'
          id='position'
          name='position'
          placeholder='Position'
          value={controls.position}
          onInput={val => controls.setPosition(val.currentTarget.value)}
        />
      </div>
      <SkillsSelectControl />
    </aside>
  )
}
