import type { SourceRecord, SourceProvision, InstrumentRelation } from '../types'
import type { Development } from './developments'
import type { RoleQuestions } from './nodeQuestionPrompts'

// Approved 29 November. Dates below record actual source review, never release recency.
export const novemberIncidentSource: SourceRecord = {
  "id": "nist-si-incident-readiness-2026",
  "title": "Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation",
  "shortTitle": "NIST Agent Incident Readiness",
  "issuer": "NIST CAISSI, NSA SISC and CISA",
  "jurisdiction": "United States — voluntary technical reference",
  "region": "United States",
  "authorityClass": "policy-guidance",
  "legalEffect": "voluntary",
  "authorityNote": "Ten voluntary practices; training and evaluation focus, not a binding standard or assurance opinion",
  "status": "active",
  "published": "2026-10-16",
  "lastVerified": "2026-11-16",
  "editorialStatus": "reviewed",
  "officialUrl": "https://www.nist.gov/document/keypracticesforincidentreadinessandresponseinsuperintelligence-trainingandevaluation",
  "summary": "NIST CAISSI, NSA SISC and CISA set out ten voluntary practices for incident readiness and response during training and evaluation of highly capable agents. The guidance distinguishes significant uninstructed control actions from adversarially instructed activity; it highlights independent evidence, containment and human recovery decisions. Voluntary reports do not replace existing legal reporting duties.",
  "applicability": "Primarily for organisations training and evaluating highly capable agents with long task horizons or limited supervision. The report defines significant uninstructed control actions separately from adversarially instructed activity. Voluntary reports do not replace existing legal notification duties. October 2026 version 1.0, all 14 pages reviewed 16 November; cited sources and operational effectiveness not independently validated. Original Atlas synopsis and questions; TLP:CLEAR permits broad sharing while retaining standard copyright rules. No third-party figures or report reproduction.",
  "sectors": [
    "Cross-sector"
  ],
  "detailAvailability": "full-public-text",
  "conceptIds": [
    "incident-response",
    "human-oversight",
    "auditability",
    "evaluation"
  ],
  "provisions": [
    {
      "id": "nist-si-incident-evidence-recovery",
      "ref": "Pages 6–9; introduction for definition and scope",
      "title": "Independent evidence, containment and human recovery",
      "summary": "Preserve evidence independently of the agent, protect monitoring/logs, validate containment before resumption and retain human authority over recovery. These are recommended practices, not evidence that a deployed system is effective.",
      "conceptIds": [
        "incident-response",
        "human-oversight",
        "auditability",
        "evaluation"
      ],
      "sourceUrl": "https://www.nist.gov/document/keypracticesforincidentreadinessandresponseinsuperintelligence-trainingandevaluation#page=6",
      "granularity": "practice",
      "reviewedAt": "2026-11-16",
      "editorialStatus": "reviewed",
      "note": "Original Atlas synopsis of the voluntary report. Independent monitoring, protected evidence and verified containment inform a human recovery decision; they do not demonstrate an effective implementation."
    }
  ]
}

export const novemberSections: Record<string, SourceProvision[]> = {
  "au-far-act": [
    {
      "id": "far-reporting-simplification-2026",
      "ref": "F2026L01491, section 2 and Schedule 1; RG279 §4.2.2",
      "title": "Reporting simplified; accountability retained",
      "summary": "Rules registered 12 November commenced 13 November 2026 and remove key-function register reporting. Associated final RG279 guidance removes map detail about who reports directly to an accountable person; whom that person reports to remains required. Core accountability duties and maps remain. Portal fields may persist while key-function information is voluntary.",
      "conceptIds": [
        "accountability",
        "documentation",
        "traceability"
      ],
      "granularity": "section",
      "sourceUrl": "https://www.legislation.gov.au/F2026L01491/asmade/text",
      "reviewedAt": "2026-11-16",
      "editorialStatus": "reviewed",
      "note": "Selected related amendment and final guidance, not an amendment to the Act’s original dates. Registration is not commencement: section 2 provides the following day. APRA/ASIC confirmed the change on 13 November. Original Atlas synopsis, APRA web CC BY 4.0; RG279 own text CC BY 3.0 Australia, ASIC attribution; no logos or third-party material."
    }
  ],
  "mit-ai-risk-mitigations": [
    {
      "id": "mit-mitigation-repository-overview",
      "ref": "November 2026 report cover; workbook About and data dictionary",
      "title": "Expanded mitigation repository — metadata overview",
      "summary": "The repository contains 2,206 unique mitigation IDs from 47 source frameworks, organised by mitigation domain and instrument with additional coding taxonomies. Counts and source foreign keys were checked; individual coding, complete methods and effectiveness were not validated.",
      "conceptIds": [
        "risk-treatment",
        "evidence-quality",
        "provenance"
      ],
      "granularity": "summary",
      "sourceUrl": "https://airisk.mit.edu/ai-risk-mitigations",
      "reviewedAt": "2026-11-16",
      "editorialStatus": "reviewed",
      "note": "Metadata review only. Report cover: November 2026, exact release day unknown; workbook snapshot: 8 October 2026. Attribute MIT AI Risk Initiative, CC BY 4.0, original Atlas synopsis. No automatic control-spine migration or changes to the Atlas risk dataset."
    }
  ]
}

export const novemberSourceQuestions: Record<string, RoleQuestions> = {
  "nist-si-incident-readiness-2026": {
    "board": "Who can stop agent training or evaluation and authorise recovery after a control incident?",
    "executive": "Can we preserve independent evidence and contain an agent without relying on its own account of events?",
    "regulator": "How are uninstructed control incidents distinguished from adversarially instructed actions and existing reportable incidents?",
    "assurance": "What independent logs and containment tests would support a human decision to resume operation?"
  }
}

export const novemberSectionQuestions: Record<string, RoleQuestions> = {
  "nist-si-incident-evidence-recovery": {
    "board": "Who owns the decision that containment evidence is sufficient to resume an agent experiment?",
    "executive": "Can independent monitors and protected logs survive the actions being investigated?",
    "regulator": "What criteria distinguish safe containment from an agent merely appearing to stop?",
    "assurance": "Can an independent reviewer reconstruct the event without relying solely on agent-generated logs?"
  },
  "far-reporting-simplification-2026": {
    "board": "Who confirms that reporting simplification leaves our accountable ownership and oversight intact?",
    "executive": "Which key-function register fields and map details can change while preserving who each accountable person reports to?",
    "regulator": "How has the entity separated the commenced rule change from unchanged accountability obligations?",
    "assurance": "Can we trace each removed reporting field to the amendment or guidance paragraph and verify the retained map information?"
  },
  "mit-mitigation-repository-overview": {
    "board": "Which mitigation choices have supporting evidence for our context rather than merely appearing in a repository?",
    "executive": "How will we distinguish the expanded repository metadata from our currently curated control model?",
    "regulator": "Can the organisation trace a selected mitigation to its source, context and evidence limits?",
    "assurance": "Which coding and effectiveness assumptions would need checking before a repository entry informs an assurance criterion?"
  },
  "cps230-incidents": {
    "board": "Can accountable leaders act promptly on material incidents without treating the outer reporting limit as a waiting period?",
    "executive": "Which procedure distinguishes material operational incidents from critical-operation disruptions outside tolerance?",
    "regulator": "What evidence establishes awareness, materiality, tolerance breach and the timing of each notification?",
    "assurance": "Do incident records show prompt escalation and the correct 72-hour or 24-hour trigger, including applicable exceptions?"
  }
}

export const novemberDevelopments: Development[] = [
  {
    "id": "eu-fria-draft-template-20261116",
    "published": "2026-11-16",
    "reviewed": "2026-11-23",
    "added": "2026-11-29",
    "dateBasis": "Commission notice published; testing-interest and feedback deadlines are distinct",
    "status": "Draft template; feedback open",
    "issuer": "European Commission",
    "title": "EU seeks feedback and voluntary testing of a draft rights-impact template",
    "summary": "The Commission’s draft Article 27 template is open for feedback until 15 January 2027. Expressions of interest in voluntary practical testing are due 4 December 2026.",
    "implication": "Atlas interpretation: assess whether a planned use could fall within the relevant deployer scope. The notice states the obligation applies from 2 December 2027. The draft attachment has not been assessed by Atlas. European Commission own text CC BY 4.0; original Atlas synopsis/questions, no Getty image or endorsement.",
    "question": "Which planned high-risk AI use could need a fundamental-rights assessment, and who owns that decision?",
    "topics": [
      "risk",
      "governance",
      "testing"
    ],
    "sourceId": "eu-ai-act",
    "url": "https://digital-strategy.ec.europa.eu/en/news/commission-seeks-feedback-draft-template-fundamental-rights-impact-assessment-under-ai-act"
  },
  {
    "id": "far-reporting-simplification-20261113",
    "published": "2026-11-13",
    "reviewed": "2026-11-16",
    "added": "2026-11-29",
    "dateBasis": "APRA/ASIC release and commencement 13 November; rule registration 12 November",
    "status": "Commenced reporting change; associated final guidance",
    "issuer": "APRA and ASIC",
    "title": "FAR reporting simplified; core accountability unchanged",
    "summary": "Key-function register reporting was removed from 13 November 2026. Final guidance also removes map details identifying who reports directly to an accountable person; maps still identify whom that person reports to.",
    "implication": "Atlas interpretation: update reporting instructions while preserving required accountability information. Rules were registered 12 November and commenced the following day; portal fields may remain. APRA/ASIC own web text CC BY 4.0; original synopsis and questions.",
    "question": "Does the reporting change affect who remains accountable for our AI-related responsibilities?",
    "topics": [
      "governance",
      "evidence"
    ],
    "sourceId": "au-far-act",
    "url": "https://www.apra.gov.au/news-and-publications/apra-and-asic-release-final-guidance-streamline-far-reporting"
  },
  {
    "id": "apra-system-risk-outlook-20261112",
    "published": "2026-11-12",
    "reviewed": "2026-11-16",
    "added": "2026-11-29",
    "dateBasis": "Official outlook published",
    "status": "Supervisory outlook; planned scenario exercise",
    "issuer": "APRA",
    "title": "APRA connects AI, shared dependencies and system-wide risk",
    "summary": "APRA’s November outlook connects AI use inside institutions, external AI-enabled threats, shared-provider dependencies and wider economic disruption. Its planned 2027 System Stress Test will explore severe but plausible AI-driven shocks.",
    "implication": "Atlas interpretation: examine the channels separately and consider where dependencies could connect them. Planned scenarios are not a forecast or a new standalone AI prudential standard. APRA own web text CC BY 4.0; no independently verified third-party statistics.",
    "question": "Where could AI and shared service providers create connected exposures across our business?",
    "topics": [
      "risk",
      "resilience",
      "governance"
    ],
    "sourceId": "apra-ai-letter-2026",
    "url": "https://www.apra.gov.au/news-and-publications/apras-system-risk-outlook-november-2026"
  },
  {
    "id": "nist-si-incident-practices-20261016",
    "published": "2026-10-16",
    "reviewed": "2026-11-16",
    "added": "2026-11-29",
    "dateBasis": "Official release 16 October; report version October 2026",
    "status": "Voluntary technical practices",
    "issuer": "NIST CAISSI, NSA SISC and CISA",
    "title": "Voluntary incident practices for highly capable-agent evaluation",
    "summary": "NIST, NSA and CISA describe ten voluntary practices for incident readiness and response during highly capable-agent training and evaluation. Independent evidence, containment and human recovery decisions are central themes.",
    "implication": "Atlas interpretation: compare one actual evaluation workflow with the practices. Distinguish uninstructed control incidents from adversarially instructed actions; voluntary reporting does not replace legal duties. No effectiveness or assurance conclusion is established.",
    "question": "Do these voluntary practices reveal a gap in our oversight of highly capable agent experiments?",
    "topics": [
      "security",
      "resilience",
      "testing"
    ],
    "sourceId": "nist-si-incident-readiness-2026",
    "url": "https://www.nist.gov/document/keypracticesforincidentreadinessandresponseinsuperintelligence-trainingandevaluation",
    "timeline": false
  },
  {
    "id": "ico-agentic-evidence-consultation-20261008",
    "published": "2026-10-08",
    "reviewed": "2026-11-23",
    "added": "2026-11-29",
    "dateBasis": "Original consultation opening; closure is status, not a new publication date",
    "status": "Consultation closed 20 November; draft guidance",
    "issuer": "ICO",
    "title": "ICO agentic call for evidence closed 20 November",
    "summary": "The ICO agentic-AI call for evidence opened 8 October and closed 20 November 2026. The public notice concerns draft guidance; final guidance was not established by this review.",
    "implication": "Atlas interpretation: distinguish the closed evidence-gathering exercise from final guidance and existing legal duties. Questionnaire, responses and draft guidance were not substantively assessed. ICO own text OGL v3.0; original Atlas summary/questions, no survey text or logos.",
    "question": "Which agentic privacy issues have we observed that existing ICO guidance leaves unresolved?",
    "topics": [
      "data",
      "governance",
      "agentic"
    ],
    "sourceId": "uk-ico-ai-guidance",
    "url": "https://citizen-space.ico.org.uk/regulatory-risk/agentic-ai-call-for-evidence/"
  }
]

export const novemberDevelopmentPrompts: Record<string, { questions: RoleQuestions; askFor: string; followUp: string }> = {
  "eu-fria-draft-template-20261116": {
    "questions": {
      "board": "Which planned high-risk AI use could need a fundamental-rights assessment, and who owns that decision?",
      "executive": "Can we test the draft template against one planned use while keeping the legal scope assessment explicit?",
      "regulator": "What supports the deployer’s assessment of Article 27 scope and its proposed notification process?",
      "assurance": "Which parts of the draft assessment rest on verified evidence, and which controls remain untested?"
    },
    "askFor": "A scoped use-case assessment, named owner, verified impact evidence and separate decisions about testing interest and template feedback.",
    "followUp": "Which assumption about scope or timing needs checking before participation?"
  },
  "far-reporting-simplification-20261113": {
    "questions": {
      "board": "Does the reporting change affect who remains accountable for our AI-related responsibilities?",
      "executive": "What needs updating in our FAR reporting process following the 13 November commencement?",
      "regulator": "Can the entity explain which administrative requirements changed and which obligations remain?",
      "assurance": "What evidence shows that updated reporting instructions preserve the required accountability information?"
    },
    "askFor": "A dated comparison of the amending rules, RG279 §4.2.2 and reporting instructions, including retained accountability information.",
    "followUp": "Who verifies the distinction between a removed field and a retained duty?"
  },
  "apra-system-risk-outlook-20261112": {
    "questions": {
      "board": "Where could AI and shared service providers create connected exposures across our business?",
      "executive": "Have we assessed internal AI use, AI-enabled external attacks, supplier dependencies and economic shocks separately?",
      "regulator": "What evidence supports the entity’s assessment of shared dependencies and severe but plausible AI scenarios?",
      "assurance": "Which dependency assumptions and recovery plans have been tested, and what remains a scenario rather than observed evidence?"
    },
    "askFor": "A dependency map, named risk owners, severe but plausible scenarios and evidence of recovery testing, with assumptions explicit.",
    "followUp": "Which shared dependency could connect otherwise separate AI-related shocks?"
  },
  "nist-si-incident-practices-20261016": {
    "questions": {
      "board": "Do these voluntary practices reveal a gap in our oversight of highly capable agent experiments?",
      "executive": "Which training or evaluation workflow should we compare with the new practices first?",
      "regulator": "How will we distinguish voluntary control-incident reporting from existing notification duties?",
      "assurance": "What would need to be tested before using these recommendations as assurance criteria?"
    },
    "askFor": "An evaluation incident plan, protected evidence, containment criteria and a named human authority for resumption.",
    "followUp": "Which recommended practice has been tested in the actual environment?"
  },
  "ico-agentic-evidence-consultation-20261008": {
    "questions": {
      "board": "Which agentic privacy issues have we observed that existing ICO guidance leaves unresolved?",
      "executive": "Which real agent workflows could provide evidence for the ICO’s consultation, rather than hypothetical examples?",
      "regulator": "Where do current data-protection expectations need clearer application to an agent’s changing tools and delegated tasks?",
      "assurance": "Can we separate documented privacy controls from evidence of how agents actually handled personal data?"
    },
    "askFor": "Documented agent workflows, observed personal-data handling, privacy-control evidence and unresolved guidance questions.",
    "followUp": "Which concern remains unresolved after the consultation closed?"
  }
}

export const novemberIncidentContextRelation: InstrumentRelation = {
  "id": "nist-si-incident-secure-development-context",
  "sourceId": "nist-si-incident-readiness-2026",
  "targetId": "nist-sp-800-218a",
  "type": "aligns-with",
  "basis": "cross-framework-synthesis",
  "confidence": "medium",
  "explanation": "Atlas thematic interpretation: both references inform AI development discussions, with distinct scopes. Incident readiness for highly capable-agent training/evaluation is not the same as the SSDF AI community profile for model/software development. No equivalent obligations, published crosswalk or effectiveness conclusion is inferred.",
  "sourceAnchors": [
    "Incident practices introduction and pages 6–9",
    "SP 800-218A official abstract and scope",
    "Atlas contextual navigation only"
  ],
  "citations": [
    {
      "sourceTitle": "Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation",
      "url": "https://www.nist.gov/document/keypracticesforincidentreadinessandresponseinsuperintelligence-trainingandevaluation",
      "locator": "Introduction and pages 6–9",
      "accessedAt": "2026-11-16"
    },
    {
      "sourceTitle": "NIST SP 800-218A",
      "url": "https://csrc.nist.gov/pubs/sp/800/218/a/final",
      "locator": "Official abstract and scope; prior Atlas review 19 October 2026",
      "accessedAt": "2026-10-19"
    }
  ]
}

