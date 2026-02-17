# Bulk Scores (All Judges)

Base URL: http://localhost:4000

> Use the admin token for these endpoints.

---

## Admin Bulk Scores (Round 1 & Round 2)
POST /api/scores/bulk/admin

### Payload (array)
```json
[
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-001",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 12,
    "innovationCreativity": 16,
    "feasibilityPracticality": 15,
    "marketImpactPotential": 13,
    "technologyDomainRelevance": 12,
    "pitchDeliveryQA": 11,
    "bonus": 3
  },
  {
    "judgeId": "JDG-011",
    "teamId": "FIN-001",
    "domainKey": "fintech_ecommerce",
    "round": "Round 2",
    "problemIdentification": 11,
    "innovationCreativity": 15,
    "feasibilityPracticality": 14,
    "marketImpactPotential": 12,
    "technologyDomainRelevance": 13,
    "pitchDeliveryQA": 12,
    "bonus": 2
  }
]
```

---

## Full Bulk Scores (All Round 1 Judges in One Request)
POST /api/scores/bulk/admin

```json
[
  { "judgeId": "JDG-001", "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "judgeId": "JDG-001", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "judgeId": "JDG-001", "teamId": "FIN-005", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "judgeId": "JDG-001", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "judgeId": "JDG-001", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },

  { "judgeId": "JDG-002", "teamId": "FIN-002", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-002", "teamId": "FIN-004", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-002", "teamId": "FIN-006", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-002", "teamId": "FIN-008", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-002", "teamId": "FIN-010", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },

  { "judgeId": "JDG-003", "teamId": "HEA-001", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "judgeId": "JDG-003", "teamId": "HEA-003", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "judgeId": "JDG-003", "teamId": "HEA-005", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "judgeId": "JDG-003", "teamId": "HEA-007", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "judgeId": "JDG-003", "teamId": "HEA-009", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },

  { "judgeId": "JDG-004", "teamId": "HEA-002", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-004", "teamId": "HEA-004", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-004", "teamId": "HEA-006", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-004", "teamId": "HEA-008", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-004", "teamId": "HEA-010", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },

  { "judgeId": "JDG-005", "teamId": "AGR-001", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "judgeId": "JDG-005", "teamId": "AGR-003", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "judgeId": "JDG-005", "teamId": "AGR-005", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "judgeId": "JDG-005", "teamId": "AGR-007", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "judgeId": "JDG-005", "teamId": "AGR-009", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },

  { "judgeId": "JDG-006", "teamId": "AGR-002", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-006", "teamId": "AGR-004", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-006", "teamId": "AGR-006", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-006", "teamId": "AGR-008", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-006", "teamId": "AGR-010", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },

  { "judgeId": "JDG-007", "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "judgeId": "JDG-007", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "judgeId": "JDG-007", "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "judgeId": "JDG-007", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "judgeId": "JDG-007", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },

  { "judgeId": "JDG-008", "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-008", "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-008", "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-008", "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-008", "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },

  { "judgeId": "JDG-009", "teamId": "SKL-001", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "judgeId": "JDG-009", "teamId": "SKL-003", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "judgeId": "JDG-009", "teamId": "SKL-005", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "judgeId": "JDG-009", "teamId": "SKL-007", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "judgeId": "JDG-009", "teamId": "SKL-009", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },

  { "judgeId": "JDG-010", "teamId": "SKL-002", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-010", "teamId": "SKL-004", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-010", "teamId": "SKL-006", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "judgeId": "JDG-010", "teamId": "SKL-008", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "judgeId": "JDG-010", "teamId": "SKL-010", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

---

## Example: Bulk Scores Grouped by Judge (Round 1)
Use this format to paste many scores for one judge in a single request.

```json
[
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-001",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 12,
    "innovationCreativity": 16,
    "feasibilityPracticality": 15,
    "marketImpactPotential": 13,
    "technologyDomainRelevance": 12,
    "pitchDeliveryQA": 11,
    "bonus": 3
  },
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-003",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 13,
    "innovationCreativity": 17,
    "feasibilityPracticality": 16,
    "marketImpactPotential": 12,
    "technologyDomainRelevance": 13,
    "pitchDeliveryQA": 12,
    "bonus": 2
  },
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-005",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 11,
    "innovationCreativity": 16,
    "feasibilityPracticality": 15,
    "marketImpactPotential": 12,
    "technologyDomainRelevance": 11,
    "pitchDeliveryQA": 12,
    "bonus": 3
  }
]
```

### Notes
- `round` is optional. Defaults to "Round 1".
- Valid rounds: "Round 1", "Round 2".
- For Round 1, domain allocations are enforced.
- For Round 2, round-two allocations are enforced.
- Duplicate scores are skipped.

---

## Optional: Judge Bulk Scores (per judge token)
POST /api/scores/bulk

```json
[
  { "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 }
]
```
