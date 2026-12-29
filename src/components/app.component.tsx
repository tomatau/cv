import { ControlPanel, ControlsProvider } from '@/components/controls'
import { Html } from '@/components/layout/html.component'
import { Sidebar } from '@/components/layout/sidebar.component'
import {
  EducationSection,
  ExpertiseSection,
  InterestsSection,
  JobOverlayProvider,
  PersonalDetailsSection,
  ProfessionalExperienceSection,
  SkillsSection,
  SocialSection,
} from '@/components/sections'
import { BrowserWarning } from '@/components/utils/browser-warning.component'
import { useState } from 'react'

function Cv({
  drawerOpen,
  onDrawerClose,
}: {
  drawerOpen: boolean
  onDrawerClose: () => void
}) {
  return (
    <>
      <main className='content'>
        <PersonalDetailsSection />
        <ExpertiseSection />
        <EducationSection />
        <ProfessionalExperienceSection />
        <InterestsSection />
      </main>
      <Sidebar isOpen={drawerOpen} onClose={onDrawerClose}>
        <SocialSection />
        <SkillsSection />
      </Sidebar>
      {drawerOpen && (
        <div
          className='drawer-backdrop web-only'
          onClick={onDrawerClose}
          aria-hidden
        />
      )}
    </>
  )
}

export function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  return (
    <Html>
      <ControlsProvider>
        <JobOverlayProvider>
          <body>
            <BrowserWarning />
            <ControlPanel onMenuClick={() => setDrawerOpen(true)} />
            <Cv
              drawerOpen={drawerOpen}
              onDrawerClose={() => setDrawerOpen(false)}
            />
          </body>
        </JobOverlayProvider>
      </ControlsProvider>
    </Html>
  )
}
