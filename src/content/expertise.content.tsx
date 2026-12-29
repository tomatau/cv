import { DetailNode, Exhaustive } from './types'
import { formatYears, yearsAcross, yearsSince } from './years-across'

type Expertise = {
  heading: string
  details: DetailNode[]
}

// Only part of the Beamery period, so these cannot come from its dates
const BEAMERY_YEARS = { manager: 2, techLead: 3, principal: 3 }

export const expertise: Expertise[] = [
  {
    heading: 'Leadership',
    details: [
      {
        text: `${formatYears(BEAMERY_YEARS.manager + yearsSince('framer'))} managing engineers, currently with 11 direct reports across two teams`,
        children: [
          {
            text: 'Owning billing, plans and the AI credit platform',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
      {
        text: 'Coached engineers to mid-level and senior promotions at Beamery and Framer',
      },
      {
        text: `${formatYears(BEAMERY_YEARS.techLead + yearsSince('framer'))} as a tech lead across two scale-ups, including ${BEAMERY_YEARS.principal} as a department principal engineer`,
        children: [
          {
            text: 'Enabling over 40 engineers in delivery teams',
            exhaustive: Exhaustive.exhaustive,
          },
          {
            text: 'Leading enablement team of 6 engineers',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
      {
        text: 'Lead department level front-end engineering alignment',
        children: [
          {
            text: 'Across 12 teams and over 20 front-end engineers',
            exhaustive: Exhaustive.exhaustive,
          },
          {
            text: 'Rolling out design system, WCAG 2.1 compliance and multi-language',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
      {
        text: `${formatYears(yearsAcross(['thinkfulLead', 'thinkfulWriter']))} as a professional full-stack mentor`,
        children: [
          {
            text: 'Writing curriculum and running office hours for 100s of students',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
      {
        text: 'Lead delivery on dozens of customer facing and internal products',
        children: [
          {
            text: 'Technical discovery, collaboration, documentation, delegation, goal and scope setting, success measures and stakeholder reporting',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
    ],
  },
  {
    heading: 'Full stack',
    details: [
      {
        text: `${formatYears(yearsSince('jda'))} experience owning and building back-end and front-end products`,
        children: [
          {
            text: 'Designing and building RESTful APIs and Microservices',
            exhaustive: Exhaustive.exhaustive,
          },
          {
            text: 'Designing and building single page applications with evolving tech stacks',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
    ],
  },
  {
    heading: 'Web operations',
    details: [
      {
        text: `${formatYears(yearsSince('jda'))} experience in web application delivery`,
        children: [
          {
            text: 'Deploying, continuous integration and monitoring',
            exhaustive: Exhaustive.exhaustive,
          },
        ],
      },
    ],
  },
]
