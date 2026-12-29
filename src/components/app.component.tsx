import { ControlPanel, ControlsProvider } from '@/components/controls'
import { DrawerProvider, useDrawer } from '@/components/layout/drawer-context'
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

function Cv() {
  const { isOpen, close } = useDrawer()
  return (
    <>
      <main className='content'>
        <PersonalDetailsSection />
        <ExpertiseSection />
        <EducationSection />
        <ProfessionalExperienceSection />
        <InterestsSection />
      </main>
      <Sidebar>
        <SocialSection />
        <SkillsSection />
      </Sidebar>
      {isOpen && (
        <div className='drawer-backdrop web-only' onClick={close} aria-hidden />
      )}
    </>
  )
}

export function App() {
  return (
    <Html>
      <ControlsProvider>
        <DrawerProvider>
          <JobOverlayProvider>
            <body>
              <BrowserWarning />
              <ControlPanel />
              <Cv />
            </body>
          </JobOverlayProvider>
        </DrawerProvider>
      </ControlsProvider>
    </Html>
  )
}
