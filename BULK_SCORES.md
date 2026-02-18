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
    "problemIdentification": 12.5,
    "innovationCreativity": 16.8,
    "feasibilityPracticality": 14.3,
    "marketImpactPotential": 13.2,
    "technologyDomainRelevance": 12.7,
    "pitchDeliveryQA": 11.5,
    "bonus": 2.5
  },
  {
    "judgeId": "JDG-011",
    "teamId": "FIN-001",
    "domainKey": "fintech_ecommerce",
    "round": "Round 2",
    "problemIdentification": 11.8,
    "innovationCreativity": 15.2,
    "feasibilityPracticality": 14.6,
    "marketImpactPotential": 12.3,
    "technologyDomainRelevance": 13.5,
    "pitchDeliveryQA": 12.1,
    "bonus": 1.8
  }
]
```

---

## Full Bulk Scores (All Round 1 Judges in One Request)
POST /api/scores/bulk/admin

```json
[
  { "judgeId": "JDG-001", "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 12.5, "innovationCreativity": 16.8, "feasibilityPracticality": 14.3, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.7, "pitchDeliveryQA": 11.5, "bonus": 2.5 },
  { "judgeId": "JDG-001", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 13.2, "innovationCreativity": 17.3, "feasibilityPracticality": 15.9, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.4, "pitchDeliveryQA": 12.6, "bonus": 1.8 },
  { "judgeId": "JDG-001", "teamId": "FIN-005", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 11.3, "innovationCreativity": 16.2, "feasibilityPracticality": 14.8, "marketImpactPotential": 11.9, "technologyDomainRelevance": 11.5, "pitchDeliveryQA": 12.1, "bonus": 2.9 },
  { "judgeId": "JDG-001", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 12.7, "innovationCreativity": 18.4, "feasibilityPracticality": 15.6, "marketImpactPotential": 13.8, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 13.2, "bonus": 2.2 },
  { "judgeId": "JDG-001", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 13.4, "innovationCreativity": 17.1, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.5, "technologyDomainRelevance": 12.8, "pitchDeliveryQA": 12.3, "bonus": 2.8 },
  { "judgeId": "JDG-001", "teamId": "FIN-011", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 11.2, "innovationCreativity": 15.3, "feasibilityPracticality": 14.1, "marketImpactPotential": 12.4, "technologyDomainRelevance": 11.3, "pitchDeliveryQA": 11.2, "bonus": 2.1 },
  { "judgeId": "JDG-001", "teamId": "FIN-013", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 12.3, "innovationCreativity": 16.4, "feasibilityPracticality": 15.1, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.3, "bonus": 2.7 },
  { "judgeId": "JDG-001", "teamId": "FIN-015", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 10.3, "innovationCreativity": 14.2, "feasibilityPracticality": 13.4, "marketImpactPotential": 11.3, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 10.1, "bonus": 2.2 },

  { "judgeId": "JDG-002", "teamId": "FIN-002", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 8.3, "innovationCreativity": 12.6, "feasibilityPracticality": 13.1, "marketImpactPotential": 9.4, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 9.5, "bonus": 1.9 },
  { "judgeId": "JDG-002", "teamId": "FIN-004", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 9.1, "innovationCreativity": 13.3, "feasibilityPracticality": 12.4, "marketImpactPotential": 10.2, "technologyDomainRelevance": 9.7, "pitchDeliveryQA": 8.3, "bonus": 1.1 },
  { "judgeId": "JDG-002", "teamId": "FIN-006", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 7.2, "innovationCreativity": 11.5, "feasibilityPracticality": 12.3, "marketImpactPotential": 8.7, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 9.2, "bonus": 2.1 },
  { "judgeId": "JDG-002", "teamId": "FIN-008", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 10.4, "innovationCreativity": 12.2, "feasibilityPracticality": 13.5, "marketImpactPotential": 9.8, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 8.1, "bonus": 1.3 },
  { "judgeId": "JDG-002", "teamId": "FIN-010", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 8.6, "innovationCreativity": 14.2, "feasibilityPracticality": 13.2, "marketImpactPotential": 10.1, "technologyDomainRelevance": 9.4, "pitchDeliveryQA": 9.3, "bonus": 2.3 },
  { "judgeId": "JDG-002", "teamId": "FIN-012", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 9.2, "innovationCreativity": 13.4, "feasibilityPracticality": 12.3, "marketImpactPotential": 10.3, "technologyDomainRelevance": 9.2, "pitchDeliveryQA": 9.1, "bonus": 1.2 },
  { "judgeId": "JDG-002", "teamId": "FIN-014", "domainKey": "fintech_ecommerce", "round": "Round 1", "problemIdentification": 10.1, "innovationCreativity": 15.2, "feasibilityPracticality": 14.1, "marketImpactPotential": 11.2, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 10.3, "bonus": 2.1 },

  { "judgeId": "JDG-003", "teamId": "HEA-001", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 12.4, "innovationCreativity": 16.5, "feasibilityPracticality": 14.7, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 11.3, "bonus": 2.7 },
  { "judgeId": "JDG-003", "teamId": "HEA-003", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 13.1, "innovationCreativity": 17.2, "feasibilityPracticality": 15.8, "marketImpactPotential": 12.3, "technologyDomainRelevance": 13.2, "pitchDeliveryQA": 12.4, "bonus": 1.9 },
  { "judgeId": "JDG-003", "teamId": "HEA-005", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 11.6, "innovationCreativity": 16.3, "feasibilityPracticality": 14.9, "marketImpactPotential": 12.4, "technologyDomainRelevance": 11.3, "pitchDeliveryQA": 12.2, "bonus": 2.8 },
  { "judgeId": "JDG-003", "teamId": "HEA-011", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 11.3, "innovationCreativity": 15.4, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.3, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 11.3, "bonus": 2.2 },
  { "judgeId": "JDG-003", "teamId": "HEA-013", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 12.4, "innovationCreativity": 16.3, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 12.4, "bonus": 2.8 },
  { "judgeId": "JDG-003", "teamId": "HEA-015", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 14.3, "feasibilityPracticality": 13.3, "marketImpactPotential": 11.2, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 10.2, "bonus": 2.1 },
  { "judgeId": "JDG-003", "teamId": "HEA-007", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 12.8, "innovationCreativity": 18.1, "feasibilityPracticality": 15.5, "marketImpactPotential": 14.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.1, "bonus": 2.3 },
  { "judgeId": "JDG-003", "teamId": "HEA-009", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 13.2, "innovationCreativity": 17.4, "feasibilityPracticality": 15.1, "marketImpactPotential": 13.3, "technologyDomainRelevance": 12.5, "pitchDeliveryQA": 12.2, "bonus": 2.6 },

  { "judgeId": "JDG-004", "teamId": "HEA-002", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 8.2, "innovationCreativity": 12.5, "feasibilityPracticality": 13.2, "marketImpactPotential": 9.5, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 9.4, "bonus": 1.8 },
  { "judgeId": "JDG-004", "teamId": "HEA-004", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 9.3, "innovationCreativity": 13.1, "feasibilityPracticality": 12.3, "marketImpactPotential": 10.1, "technologyDomainRelevance": 9.6, "pitchDeliveryQA": 8.2, "bonus": 1.2 },
  { "judgeId": "JDG-004", "teamId": "HEA-012", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 9.1, "innovationCreativity": 13.3, "feasibilityPracticality": 12.4, "marketImpactPotential": 10.2, "technologyDomainRelevance": 9.1, "pitchDeliveryQA": 9.3, "bonus": 1.3 },
  { "judgeId": "JDG-004", "teamId": "HEA-014", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 15.1, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.3, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 10.1, "bonus": 2.2 },
  { "judgeId": "JDG-004", "teamId": "HEA-006", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 7.1, "innovationCreativity": 11.6, "feasibilityPracticality": 12.4, "marketImpactPotential": 8.6, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 9.1, "bonus": 2.2 },
  { "judgeId": "JDG-004", "teamId": "HEA-008", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 12.3, "feasibilityPracticality": 13.3, "marketImpactPotential": 9.7, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 8.2, "bonus": 1.4 },
  { "judgeId": "JDG-004", "teamId": "HEA-010", "domainKey": "health_biotech", "round": "Round 1", "problemIdentification": 8.5, "innovationCreativity": 14.1, "feasibilityPracticality": 13.1, "marketImpactPotential": 10.2, "technologyDomainRelevance": 9.3, "pitchDeliveryQA": 9.2, "bonus": 2.2 },

  { "judgeId": "JDG-005", "teamId": "AGR-001", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 12.3, "innovationCreativity": 16.6, "feasibilityPracticality": 14.8, "marketImpactPotential": 13.3, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 11.2, "bonus": 2.6 },
  { "judgeId": "JDG-005", "teamId": "AGR-003", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 13.4, "innovationCreativity": 17.1, "feasibilityPracticality": 15.7, "marketImpactPotential": 12.2, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.3, "bonus": 2.1 },
  { "judgeId": "JDG-005", "teamId": "AGR-005", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 11.4, "innovationCreativity": 16.4, "feasibilityPracticality": 14.6, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.6, "pitchDeliveryQA": 12.3, "bonus": 2.9 },
  { "judgeId": "JDG-005", "teamId": "AGR-011", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 11.4, "innovationCreativity": 15.2, "feasibilityPracticality": 14.3, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.4, "pitchDeliveryQA": 11.1, "bonus": 2.3 },
  { "judgeId": "JDG-005", "teamId": "AGR-013", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 12.2, "innovationCreativity": 16.5, "feasibilityPracticality": 15.1, "marketImpactPotential": 13.3, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 12.1, "bonus": 2.8 },
  { "judgeId": "JDG-005", "teamId": "AGR-015", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 10.1, "innovationCreativity": 14.4, "feasibilityPracticality": 13.2, "marketImpactPotential": 11.4, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 10.3, "bonus": 2.2 },
  { "judgeId": "JDG-005", "teamId": "AGR-007", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 12.6, "innovationCreativity": 18.2, "feasibilityPracticality": 15.4, "marketImpactPotential": 13.9, "technologyDomainRelevance": 12.4, "pitchDeliveryQA": 13.3, "bonus": 2.4 },
  { "judgeId": "JDG-005", "teamId": "AGR-009", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 13.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.3, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.6, "pitchDeliveryQA": 12.1, "bonus": 2.7 },

  { "judgeId": "JDG-006", "teamId": "AGR-002", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 8.1, "innovationCreativity": 12.4, "feasibilityPracticality": 13.3, "marketImpactPotential": 9.3, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 9.3, "bonus": 2.0 },
  { "judgeId": "JDG-006", "teamId": "AGR-004", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 9.2, "innovationCreativity": 13.2, "feasibilityPracticality": 12.2, "marketImpactPotential": 10.3, "technologyDomainRelevance": 9.5, "pitchDeliveryQA": 8.1, "bonus": 1.3 },
  { "judgeId": "JDG-006", "teamId": "AGR-012", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 9.3, "innovationCreativity": 13.1, "feasibilityPracticality": 12.3, "marketImpactPotential": 10.1, "technologyDomainRelevance": 9.2, "pitchDeliveryQA": 9.2, "bonus": 1.2 },
  { "judgeId": "JDG-006", "teamId": "AGR-014", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 15.3, "feasibilityPracticality": 14.1, "marketImpactPotential": 11.1, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 10.2, "bonus": 2.3 },
  { "judgeId": "JDG-006", "teamId": "AGR-006", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 7.3, "innovationCreativity": 11.4, "feasibilityPracticality": 12.2, "marketImpactPotential": 8.5, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 9.3, "bonus": 2.0 },
  { "judgeId": "JDG-006", "teamId": "AGR-008", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 10.3, "innovationCreativity": 12.1, "feasibilityPracticality": 13.4, "marketImpactPotential": 9.6, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 8.3, "bonus": 1.2 },
  { "judgeId": "JDG-006", "teamId": "AGR-010", "domainKey": "agritech_rural", "round": "Round 1", "problemIdentification": 8.4, "innovationCreativity": 14.3, "feasibilityPracticality": 13.3, "marketImpactPotential": 10.3, "technologyDomainRelevance": 9.2, "pitchDeliveryQA": 9.1, "bonus": 2.1 },

  { "judgeId": "JDG-007", "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.2, "innovationCreativity": 16.7, "feasibilityPracticality": 14.9, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 11.4, "bonus": 2.8 },
  { "judgeId": "JDG-007", "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.8, "innovationCreativity": 16.2, "feasibilityPracticality": 14.6, "marketImpactPotential": 12.9, "technologyDomainRelevance": 11.8, "pitchDeliveryQA": 11.1, "bonus": 2.6 },
  { "judgeId": "JDG-007", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 13.3, "innovationCreativity": 17.3, "feasibilityPracticality": 15.6, "marketImpactPotential": 12.4, "technologyDomainRelevance": 13.3, "pitchDeliveryQA": 12.2, "bonus": 2.2 },
  { "judgeId": "JDG-007", "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10.9, "innovationCreativity": 15.4, "feasibilityPracticality": 13.8, "marketImpactPotential": 11.8, "technologyDomainRelevance": 10.9, "pitchDeliveryQA": 10.2, "bonus": 1.9 },
  { "judgeId": "JDG-007", "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.5, "innovationCreativity": 16.5, "feasibilityPracticality": 14.7, "marketImpactPotential": 12.3, "technologyDomainRelevance": 11.4, "pitchDeliveryQA": 12.3, "bonus": 2.6 },
  { "judgeId": "JDG-007", "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 14.8, "feasibilityPracticality": 13.4, "marketImpactPotential": 11.2, "technologyDomainRelevance": 10.6, "pitchDeliveryQA": 11.1, "bonus": 2.4 },
  { "judgeId": "JDG-007", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.9, "innovationCreativity": 18.3, "feasibilityPracticality": 15.3, "marketImpactPotential": 14.1, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-007", "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.4, "innovationCreativity": 15.6, "feasibilityPracticality": 14.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.5, "pitchDeliveryQA": 10.8, "bonus": 2.2 },
  { "judgeId": "JDG-007", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 13.1, "innovationCreativity": 17.3, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.4, "technologyDomainRelevance": 12.7, "pitchDeliveryQA": 12.3, "bonus": 2.5 },
  { "judgeId": "JDG-007", "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.1, "innovationCreativity": 15.2, "feasibilityPracticality": 13.6, "marketImpactPotential": 11.9, "technologyDomainRelevance": 10.8, "pitchDeliveryQA": 11.2, "bonus": 2.3 },

  { "judgeId": "JDG-008", "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.9, "innovationCreativity": 16.1, "feasibilityPracticality": 14.7, "marketImpactPotential": 12.8, "technologyDomainRelevance": 11.9, "pitchDeliveryQA": 11.3, "bonus": 2.7 },
  { "judgeId": "JDG-008", "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 8.4, "innovationCreativity": 12.3, "feasibilityPracticality": 13.4, "marketImpactPotential": 9.2, "technologyDomainRelevance": 10.4, "pitchDeliveryQA": 9.2, "bonus": 2.1 },
  { "judgeId": "JDG-008", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.8, "innovationCreativity": 16.9, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 11.9, "bonus": 2.3 },
  { "judgeId": "JDG-008", "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 9.4, "innovationCreativity": 13.4, "feasibilityPracticality": 12.2, "marketImpactPotential": 10.4, "technologyDomainRelevance": 9.4, "pitchDeliveryQA": 8.4, "bonus": 1.1 },
  { "judgeId": "JDG-008", "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10.9, "innovationCreativity": 15.8, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.9, "technologyDomainRelevance": 10.8, "pitchDeliveryQA": 11.8, "bonus": 2.5 },
  { "judgeId": "JDG-008", "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 7.4, "innovationCreativity": 11.3, "feasibilityPracticality": 12.1, "marketImpactPotential": 8.4, "technologyDomainRelevance": 10.4, "pitchDeliveryQA": 9.4, "bonus": 2.3 },
  { "judgeId": "JDG-008", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.4, "innovationCreativity": 17.8, "feasibilityPracticality": 14.9, "marketImpactPotential": 13.6, "technologyDomainRelevance": 11.9, "pitchDeliveryQA": 12.8, "bonus": 2.2 },
  { "judgeId": "JDG-008", "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10.1, "innovationCreativity": 12.4, "feasibilityPracticality": 13.2, "marketImpactPotential": 9.4, "technologyDomainRelevance": 10.4, "pitchDeliveryQA": 8.4, "bonus": 1.2 },
  { "judgeId": "JDG-008", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.6, "innovationCreativity": 16.8, "feasibilityPracticality": 14.8, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.4, "pitchDeliveryQA": 11.9, "bonus": 2.4 },
  { "judgeId": "JDG-008", "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 8.3, "innovationCreativity": 14.4, "feasibilityPracticality": 13.4, "marketImpactPotential": 10.4, "technologyDomainRelevance": 9.1, "pitchDeliveryQA": 9.4, "bonus": 2.2 },

  { "judgeId": "JDG-009", "teamId": "SKL-011", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 11.3, "innovationCreativity": 15.2, "feasibilityPracticality": 14.1, "marketImpactPotential": 12.3, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 11.3, "bonus": 2.1 },
  { "judgeId": "JDG-009", "teamId": "SKL-013", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 12.4, "innovationCreativity": 16.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 12.1, "bonus": 2.9 },
  { "judgeId": "JDG-009", "teamId": "SKL-015", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 10.2, "innovationCreativity": 14.1, "feasibilityPracticality": 13.3, "marketImpactPotential": 11.2, "technologyDomainRelevance": 10.1, "pitchDeliveryQA": 10.2, "bonus": 2.2 },
  { "judgeId": "JDG-009", "teamId": "SKL-001", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 12.1, "innovationCreativity": 16.8, "feasibilityPracticality": 14.6, "marketImpactPotential": 13.4, "technologyDomainRelevance": 12.4, "pitchDeliveryQA": 11.1, "bonus": 2.9 },
  { "judgeId": "JDG-009", "teamId": "SKL-003", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 13.5, "innovationCreativity": 17.4, "feasibilityPracticality": 15.8, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.2, "pitchDeliveryQA": 12.5, "bonus": 2.0 },
  { "judgeId": "JDG-009", "teamId": "SKL-005", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 11.7, "innovationCreativity": 16.1, "feasibilityPracticality": 14.5, "marketImpactPotential": 12.5, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.4, "bonus": 2.7 },
  { "judgeId": "JDG-009", "teamId": "SKL-007", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 12.5, "innovationCreativity": 18.3, "feasibilityPracticality": 15.7, "marketImpactPotential": 13.7, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 13.3, "bonus": 2.3 },
  { "judgeId": "JDG-009", "teamId": "SKL-009", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 13.2, "innovationCreativity": 17.5, "feasibilityPracticality": 15.4, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.7, "pitchDeliveryQA": 12.2, "bonus": 2.8 },
  { "judgeId": "JDG-010", "teamId": "SKL-012", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 9.3, "innovationCreativity": 13.2, "feasibilityPracticality": 12.2, "marketImpactPotential": 10.1, "technologyDomainRelevance": 9.1, "pitchDeliveryQA": 9.3, "bonus": 1.1 },
  { "judgeId": "JDG-010", "teamId": "SKL-014", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 10.1, "innovationCreativity": 15.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 10.1, "bonus": 2.2 },
  { "judgeId": "JDG-010", "teamId": "SKL-002", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 8.5, "innovationCreativity": 12.5, "feasibilityPracticality": 13.1, "marketImpactPotential": 9.2, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 9.1, "bonus": 2.2 },
  { "judgeId": "JDG-010", "teamId": "SKL-004", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 9.4, "innovationCreativity": 13.2, "feasibilityPracticality": 12.1, "marketImpactPotential": 10.4, "technologyDomainRelevance": 9.3, "pitchDeliveryQA": 8.4, "bonus": 1.2 },
  { "judgeId": "JDG-010", "teamId": "SKL-006", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 7.2, "innovationCreativity": 11.5, "feasibilityPracticality": 12.3, "marketImpactPotential": 8.3, "technologyDomainRelevance": 10.4, "pitchDeliveryQA": 9.4, "bonus": 2.2 },
  { "judgeId": "JDG-010", "teamId": "SKL-008", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 10.3, "innovationCreativity": 12.2, "feasibilityPracticality": 13.1, "marketImpactPotential": 9.5, "technologyDomainRelevance": 10.3, "pitchDeliveryQA": 8.3, "bonus": 1.3 },
  { "judgeId": "JDG-010", "teamId": "SKL-010", "domainKey": "skills_edtech", "round": "Round 1", "problemIdentification": 8.2, "innovationCreativity": 14.4, "feasibilityPracticality": 13.2, "marketImpactPotential": 10.2, "technologyDomainRelevance": 9.3, "pitchDeliveryQA": 9.2, "bonus": 2.3 },
  { "judgeId": "JDG-011", "teamId": "SUS-011", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 9.2, "innovationCreativity": 13.1, "feasibilityPracticality": 12.3, "marketImpactPotential": 10.2, "technologyDomainRelevance": 9.1, "pitchDeliveryQA": 9.3, "bonus": 1.2 },
  { "judgeId": "JDG-011", "teamId": "SUS-012", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 11.2, "innovationCreativity": 15.1, "feasibilityPracticality": 14.3, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.3, "pitchDeliveryQA": 11.2, "bonus": 2.1 },
  { "judgeId": "JDG-011", "teamId": "SUS-013", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 10.3, "innovationCreativity": 14.2, "feasibilityPracticality": 13.1, "marketImpactPotential": 11.3, "technologyDomainRelevance": 10.2, "pitchDeliveryQA": 10.1, "bonus": 2.2 },
  { "judgeId": "JDG-011", "teamId": "SUS-014", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 8.3, "innovationCreativity": 12.2, "feasibilityPracticality": 11.2, "marketImpactPotential": 9.1, "technologyDomainRelevance": 9.2, "pitchDeliveryQA": 8.1, "bonus": 1.1 },
  { "judgeId": "JDG-011", "teamId": "SUS-015", "domainKey": "sustainable_smart_cities", "round": "Round 1", "problemIdentification": 12.3, "innovationCreativity": 16.2, "feasibilityPracticality": 15.1, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.3, "bonus": 2.8 }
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
    "problemIdentification": 12.5,
    "innovationCreativity": 16.8,
    "feasibilityPracticality": 14.3,
    "marketImpactPotential": 13.2,
    "technologyDomainRelevance": 12.7,
    "pitchDeliveryQA": 11.5,
    "bonus": 2.5
  },
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-003",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 13.2,
    "innovationCreativity": 17.3,
    "feasibilityPracticality": 15.9,
    "marketImpactPotential": 12.1,
    "technologyDomainRelevance": 13.4,
    "pitchDeliveryQA": 12.6,
    "bonus": 1.8
  },
  {
    "judgeId": "JDG-001",
    "teamId": "FIN-005",
    "domainKey": "fintech_ecommerce",
    "round": "Round 1",
    "problemIdentification": 11.3,
    "innovationCreativity": 16.2,
    "feasibilityPracticality": 14.8,
    "marketImpactPotential": 11.9,
    "technologyDomainRelevance": 11.5,
    "pitchDeliveryQA": 12.1,
    "bonus": 2.9
  }
]
```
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

## Delete All Scores (All Domains)
DELETE /api/scores/bulk/admin/all

### Description
Deletes all scores across all domains for all judges and rounds.

### Headers
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

### Response
```json
{
  "message": "All scores deleted successfully",
  "deletedCount": 150
}
```

### Notes
- This endpoint requires admin token authentication
- This action is irreversible - all scores will be permanently deleted
- Returns the count of deleted score records
- Deletes scores from all domains, all judges, and both Round 1 and Round 2

---

## Optional: Judge Bulk Scores (per judge token)
POST /api/scores/bulk

```json
[
  { "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "problemIdentification": 12.5, "innovationCreativity": 16.8, "feasibilityPracticality": 14.3, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.7, "pitchDeliveryQA": 11.5, "bonus": 2.5 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 13.2, "innovationCreativity": 17.3, "feasibilityPracticality": 15.9, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.4, "pitchDeliveryQA": 12.6, "bonus": 1.8 }
]
```
