import { PillarPage } from '@/components/pillar-page'

export default function PowerPage() {
  return (
    <PillarPage
      number="02"
      title="Citizen Power"
      summary="People turn participation into practical capability through skills, collective action, local economic choices and access to opportunity."
      purpose="Help citizens coordinate what they can contribute while keeping economic activity and skills records under separate, purpose-specific control."
      capabilities={[
        {
          title: 'Organise capability',
          description: 'Connect voluntary skills, time, ideas, services and resources to community-led work.',
        },
        {
          title: 'Understand skills supply',
          description: 'The National Skills Database (NSD) is intended to map real skills and qualifications, test claimed shortages and improve access to public-sector and other opportunities.',
        },
        {
          title: 'Strengthen economic agency',
          description: 'ZAR is intended to help people discover local businesses and direct purchasing toward broad-based community development.',
        },
      ]}
      journey={[
        { title: 'Choose', description: 'Decide which opportunity, skill or economic activity fits your goals.' },
        { title: 'Connect', description: 'Find people, services or organisations relevant to that choice.' },
        { title: 'Coordinate', description: 'Bring together contributions without implying that everyone must participate.' },
        { title: 'Learn', description: 'Show results and limitations so people can choose what to do next.' },
      ]}
      guardrail="NSD and ZAR are separate systems from TPSG. Sharing identity or data requires a narrow purpose, an explicit user choice and revocable access. Civic participation must not be inferred from someone's employment, skills or purchases."
    />
  )
}
