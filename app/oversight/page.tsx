import { PillarPage } from '@/components/pillar-page'

export default function OversightPage() {
  return (
    <PillarPage
      number="03"
      title="Citizen Oversight"
      summary="People can trace public commitments through plans, budgets, projects, reported progress, institutional responses and evidence of delivery."
      purpose="Make the journey from a public priority to an answer visible, source-linked and open to correction."
      capabilities={[
        {
          title: 'Trace a commitment',
          description: 'Link a priority to the responsible institution, source document, deliverable and published deadline.',
        },
        {
          title: 'Read the evidence',
          description: 'Show where a claim came from, when it was updated, what geography it covers and what the source leaves out.',
        },
        {
          title: 'Follow responses',
          description: 'Keep reports, institutional replies, corrective steps and independent verification distinct in a clear timeline.',
        },
      ]}
      journey={[
        { title: 'Source', description: 'Record the public document, dataset or citizen report and its limits.' },
        { title: 'Commitment', description: 'Identify the responsible body, expected result and time period.' },
        { title: 'Response', description: 'Show reported progress and any institutional explanation.' },
        { title: 'Verify', description: 'Record what has been checked, by whom, and what remains disputed.' },
      ]}
      guardrail="A citizen report is not proof that an allegation is true, and an institution's response is not independent verification. Public records need provenance, moderation and review before they are presented as verified findings."
    />
  )
}
