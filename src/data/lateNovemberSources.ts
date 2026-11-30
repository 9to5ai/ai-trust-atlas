import type { InstrumentRelation, SourceRecord } from '../types'
import type { Development } from './developments'
import type { RoleQuestions } from './nodeQuestionPrompts'

// User-approved 30 November. Publication dates remain distinct from review/addition dates.
export const asdTestingSource: SourceRecord = {
  "id": "asd-ai-testing-environments",
  "title": "Securing AI testing environments",
  "shortTitle": "ASD AI Testing Environments",
  "issuer": "Australian Signals Directorate",
  "jurisdiction": "Australia — voluntary technical guidance",
  "region": "Australia",
  "authorityClass": "policy-guidance",
  "legalEffect": "voluntary",
  "authorityNote": "Voluntary guidance for cyber-capability testing; not a production-security standard or assurance opinion",
  "status": "active",
  "published": "2026-11-12",
  "lastVerified": "2026-11-30",
  "editorialStatus": "reviewed",
  "officialUrl": "https://www.cyber.gov.au/publication/securing-ai-testing-environments",
  "summary": "ASD describes containment around higher-risk AI cyber testing: independent infrastructure controls, pre-test boundary verification, enforceable execution limits and protected evidence. It excludes securing production deployments.",
  "applicability": "For organisations testing AI models and agents for cyber-capability assessment or cyber-defence integration, especially with code, tools, credentials or network access. It excludes securing production environments. Entire substantive HTML guidance reviewed 30 November 2026; the PDF and cited incident reports were not independently assessed. Atlas-authored adaptation of ASD guidance, © Commonwealth of Australia 2026, CC BY 4.0 (https://www.cyber.gov.au/copyright). Excludes logos, graphics and third-party content. Guidance does not establish that a particular implementation is effective.",
  "sectors": [
    "Cross-sector",
    "Government",
    "Critical infrastructure"
  ],
  "detailAvailability": "full-public-text",
  "conceptIds": [
    "ai-security",
    "human-oversight",
    "traceability",
    "incident-response",
    "evaluation"
  ],
  "provisions": [
    {
      "id": "asd-testing-lifecycle",
      "ref": "Secure the testing lifecycle; set and verify execution limits; testing with reduced safeguards",
      "title": "Containment throughout the testing lifecycle",
      "summary": "Check containment before primary evaluation, exercise monitoring and stop controls at intended load, protect telemetry from the agent and verify cleanup. Reduced model safeguards do not remove the need for independent containment.",
      "conceptIds": [
        "ai-security",
        "human-oversight",
        "traceability",
        "incident-response",
        "evaluation"
      ],
      "sourceUrl": "https://www.cyber.gov.au/publication/securing-ai-testing-environments",
      "granularity": "practice",
      "reviewedAt": "2026-11-30",
      "editorialStatus": "reviewed",
      "note": "Atlas-authored adaptation of selected ASD testing guidance, © Commonwealth of Australia 2026, CC BY 4.0. Test boundaries and response capacity require independent evidence; these recommendations do not prove operational effectiveness or secure production deployments."
    }
  ]
}

export const asdTestingSourceQuestions: RoleQuestions = {
  "board": "Who approves the maximum test concurrency after seeing measured detection and shutdown times under that load?",
  "executive": "Which model-API and log-export connections cross the test boundary, and how is each path restricted?",
  "regulator": "What independent evidence supports allowing the primary cyber evaluation to start after containment verification?",
  "assurance": "Can we reproduce the approved harness configuration and its measured stop latency at the tested execution rate?"
}

export const asdTestingSectionQuestions: RoleQuestions = {
  "board": "Who accepts the residual risk when a proposed test needs reduced model safeguards?",
  "executive": "How will we verify that every short-lived credential, background run and external connection is removed at test closure?",
  "regulator": "Which unresolved weakness would prevent testing from starting or resuming, even if no harm has been observed?",
  "assurance": "Could the evaluated agent alter the telemetry or emergency controls used to judge its containment?"
}

// Bibliographic linking only: no adapted report text, figures, tables or statistics.
export const boeNovemberReading: Development = {
  "id": "boe-fsr-reading-20261130",
  "published": "2026-11-26",
  "reviewed": "2026-11-30",
  "added": "2026-11-30",
  "status": "Reading reference",
  "issuer": "Bank of England",
  "dateBasis": "Report published",
  "backgroundSourceId": "boe-fsif-ai",
  "title": "Bank of England: Financial Stability Report — November 2026",
  "summary": "Official report published 26 November 2026. Read the original report; the discussion questions here are Atlas-authored.",
  "implication": "Atlas interpretation: use this reading reference to frame questions about shared-service recovery and cross-firm coordination. It adds no new obligation or assurance conclusion. The linked 2025 Atlas source is background, not this report.",
  "question": "Which shared-dependency recovery scenario requires coordination beyond our own firm, and who owns that coordination?",
  "topics": [
    "resilience",
    "third-party"
  ],
  "sourceId": "boe-fsif-ai",
  "url": "https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026"
}

export const boeNovemberReadingPrompt = {
  "questions": {
    "board": "Which shared-dependency recovery scenario requires coordination beyond our own firm, and who owns that coordination?",
    "executive": "Can our recovery plan distinguish loss of a common AI provider from a local integration failure?",
    "regulator": "What evidence would distinguish firm-level recovery from restoration of a shared service used across the market?",
    "assurance": "Which assumptions in a cross-firm disruption exercise remain untested at the service-provider boundary?"
  },
  "askFor": "A shared-dependency scenario, coordination contacts, recovery assumptions and evidence showing which service boundaries were exercised.",
  "followUp": "Which recovery assumption still depends on an untested action by another organisation?"
}

// Explicit reading reference, not a control crosswalk.
export const asdTestingHarnessRelation: InstrumentRelation = {
  "id": "asd-testing-harness-reading",
  "sourceId": "asd-ai-testing-environments",
  "targetId": "asd-agentic-harnesses",
  "type": "complements",
  "basis": "explicit",
  "confidence": "high",
  "explanation": "The testing guide directs readers to ASD’s Agentic AI harnesses for broader harness guidance. This is a reading link; it does not equate the documents, map individual controls or extend testing guidance to production.",
  "sourceAnchors": [
    "Securing AI testing environments — Further guidance"
  ],
  "citations": [
    {
      "sourceTitle": "ASD: Securing AI testing environments",
      "url": "https://www.cyber.gov.au/publication/securing-ai-testing-environments",
      "locator": "Further guidance: Agentic AI harnesses",
      "accessedAt": "2026-11-30"
    }
  ]
}
