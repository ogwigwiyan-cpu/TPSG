import { PillarPage } from '@/components/pillar-page'

export default function AgendaPage() {
  return (
    <PillarPage
      number="01"
      title="Citizen Agenda"
      summary="People make public priorities clearer by surfacing needs, comparing proposals and shaping a shared agenda from community to national level."
      purpose="Turn lived experience and public evidence into a transparent record of what people want institutions to address."
      capabilities={[
        {
          title: 'Surface what matters',
          description: 'Collect needs, ideas and aspirations with enough context to understand who and what they affect.',
        },
        {
          title: 'Deliberate and prioritise',
          description: 'Make room for evidence, disagreement and minority positions before publishing a result.',
        },
        {
          title: 'Shape public proposals',
          description: 'Support agenda, manifesto and constitution drafting while keeping each version and its sources visible.',
        },
      ]}
      journey={[
        { title: 'Listen', description: 'Gather community priorities through a clearly described process.' },
        { title: 'Deliberate', description: 'Compare proposals, evidence and different points of view.' },
        { title: 'Prioritise', description: 'Publish the process, participation limits and how priorities were selected.' },
        { title: 'Follow through', description: 'Connect an agreed priority to proposals and later public commitments.' },
      ]}
      guardrail="A support count or consultation response is not automatically representative, binding or an official decision. Each process needs published rules, eligibility, method, coverage and appeal routes before real participation opens."
    />
  )
}
