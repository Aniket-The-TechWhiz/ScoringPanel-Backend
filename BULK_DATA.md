# Bulk Seed Data (Judges, Domain Assignments, Teams, Scores)

Base URL: http://localhost:4000

> Use the admin token for all admin endpoints, and the judge token for score submissions.

---

## 1) Bulk Create Judges (10)
POST /api/judges/bulk
```json
[
  { "name": "Judge 01", "judgeId": "JDG-001", "judgeType": "Internal" },
  { "name": "Judge 02", "judgeId": "JDG-002", "judgeType": "Internal" },
  { "name": "Judge 03", "judgeId": "JDG-003", "judgeType": "Internal" },
  { "name": "Judge 04", "judgeId": "JDG-004", "judgeType": "Internal" },
  { "name": "Judge 05", "judgeId": "JDG-005", "judgeType": "Internal" },
  { "name": "Judge 06", "judgeId": "JDG-006", "judgeType": "Internal" },
  { "name": "Judge 07", "judgeId": "JDG-007", "judgeType": "Internal" },
  { "name": "Judge 08", "judgeId": "JDG-008", "judgeType": "Internal" },
  { "name": "Judge 09", "judgeId": "JDG-009", "judgeType": "Internal" },
  { "name": "Judge 10", "judgeId": "JDG-010", "judgeType": "Internal" }
]
```

---

## 1.1) Bulk Create Round 2 Judges (External)
POST /api/judges/bulk
```json
[
  { "name": "Round 2 Judge 01", "judgeId": "JDG-011", "judgeType": "External" },
  { "name": "Round 2 Judge 02", "judgeId": "JDG-012", "judgeType": "External" },
  { "name": "Round 2 Judge 03", "judgeId": "JDG-013", "judgeType": "External" }
]
```

---

## 2) Assign Judges to Domains (2 per domain)
POST /api/domain-judges/assign

### Fintech & E-commerce
```json
{ "domainKey": "fintech_ecommerce", "judgeIds": ["JDG-001", "JDG-002"] }
```

### Health & BioTech
```json
{ "domainKey": "health_biotech", "judgeIds": ["JDG-003", "JDG-004"] }
```

### AgriTech & Rural
```json
{ "domainKey": "agritech_rural", "judgeIds": ["JDG-005", "JDG-006"] }
```

### Sustainable Smart Cities
```json
{ "domainKey": "sustainable_smart_cities", "judgeIds": ["JDG-007", "JDG-008"] }
```

### Skills & EdTech
```json
{ "domainKey": "skills_edtech", "judgeIds": ["JDG-009", "JDG-010"] }
```

---

## 3) Bulk Create Teams (10 per domain, 50 total)
POST /api/teams/bulk
```json
[
  { "name": "FinTech Alpha", "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "problemStatement": "Smart checkout fraud detection", "ideaDescription": "Smart checkout fraud detection", "teamMembers": ["Alice Johnson", "Bob Smith", "Charlie Davis"] },
  { "name": "FinTech Beta", "teamId": "FIN-002", "domainKey": "fintech_ecommerce", "problemStatement": "Instant micro-loans for merchants", "ideaDescription": "Instant micro-loans for merchants", "teamMembers": ["Diana Prince", "Ethan Hunt"] },
  { "name": "FinTech Gamma", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemStatement": "BNPL risk scoring", "ideaDescription": "BNPL risk scoring", "teamMembers": ["Frank Castle", "Grace Lee", "Henry Adams"] },
  { "name": "FinTech Delta", "teamId": "FIN-004", "domainKey": "fintech_ecommerce", "problemStatement": "Cross-border fee optimizer", "ideaDescription": "Cross-border fee optimizer", "teamMembers": ["Ivy Chen", "Jack Ryan"] },
  { "name": "FinTech Epsilon", "teamId": "FIN-005", "domainKey": "fintech_ecommerce", "problemStatement": "AI-powered expense insights", "ideaDescription": "AI-powered expense insights", "teamMembers": ["Kate Bishop", "Leo Martinez", "Mia Wong"] },
  { "name": "FinTech Zeta", "teamId": "FIN-006", "domainKey": "fintech_ecommerce", "problemStatement": "KYC automation engine", "ideaDescription": "KYC automation engine", "teamMembers": ["Noah Park", "Olivia Kim"] },
  { "name": "FinTech Eta", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemStatement": "Merchant reconciliation tool", "ideaDescription": "Merchant reconciliation tool", "teamMembers": ["Paul Singh", "Quinn Taylor", "Rachel Green"] },
  { "name": "FinTech Theta", "teamId": "FIN-008", "domainKey": "fintech_ecommerce", "problemStatement": "Loyalty points exchange", "ideaDescription": "Loyalty points exchange", "teamMembers": ["Sam Wilson", "Tina Fey"] },
  { "name": "FinTech Iota", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemStatement": "Payment failure predictor", "ideaDescription": "Payment failure predictor", "teamMembers": ["Uma Patel", "Victor Stone", "Wendy Wu"] },
  { "name": "FinTech Kappa", "teamId": "FIN-010", "domainKey": "fintech_ecommerce", "problemStatement": "Invoice factoring platform", "ideaDescription": "Invoice factoring platform", "teamMembers": ["Xander Cruz", "Yuki Tanaka"] },

  { "name": "Health Bio Alpha", "teamId": "HEA-001", "domainKey": "health_biotech", "problemStatement": "Remote patient vitals monitoring", "ideaDescription": "Remote patient vitals monitoring", "teamMembers": ["Dr. Alan Grant", "Beth Cooper", "Carl Sagan"] },
  { "name": "Health Bio Beta", "teamId": "HEA-002", "domainKey": "health_biotech", "problemStatement": "AI triage assistant", "ideaDescription": "AI triage assistant", "teamMembers": ["Dana Scully", "Eric Forman"] },
  { "name": "Health Bio Gamma", "teamId": "HEA-003", "domainKey": "health_biotech", "problemStatement": "Drug adherence tracker", "ideaDescription": "Drug adherence tracker", "teamMembers": ["Fiona Apple", "George Clooney", "Helen Mirren"] },
  { "name": "Health Bio Delta", "teamId": "HEA-004", "domainKey": "health_biotech", "problemStatement": "Tele-diagnostics platform", "ideaDescription": "Tele-diagnostics platform", "teamMembers": ["Ian Malcolm", "Jessica Jones"] },
  { "name": "Health Bio Epsilon", "teamId": "HEA-005", "domainKey": "health_biotech", "problemStatement": "Personalized diet planner", "ideaDescription": "Personalized diet planner", "teamMembers": ["Karen Page", "Luke Cage", "Matt Murdock"] },
  { "name": "Health Bio Zeta", "teamId": "HEA-006", "domainKey": "health_biotech", "problemStatement": "Hospital bed optimization", "ideaDescription": "Hospital bed optimization", "teamMembers": ["Nancy Drew", "Oscar Isaac"] },
  { "name": "Health Bio Eta", "teamId": "HEA-007", "domainKey": "health_biotech", "problemStatement": "AI imaging pre-screen", "ideaDescription": "AI imaging pre-screen", "teamMembers": ["Peter Parker", "Quill Star", "Rose Tyler"] },
  { "name": "Health Bio Theta", "teamId": "HEA-008", "domainKey": "health_biotech", "problemStatement": "Genomics data annotation", "ideaDescription": "Genomics data annotation", "teamMembers": ["Steve Rogers", "Tony Stark"] },
  { "name": "Health Bio Iota", "teamId": "HEA-009", "domainKey": "health_biotech", "problemStatement": "Wearable stress analytics", "ideaDescription": "Wearable stress analytics", "teamMembers": ["Ursula Burns", "Vince Vaughn", "Wade Wilson"] },
  { "name": "Health Bio Kappa", "teamId": "HEA-010", "domainKey": "health_biotech", "problemStatement": "Smart clinic workflow", "ideaDescription": "Smart clinic workflow", "teamMembers": ["Xavier Woods", "Yvonne Strahovski"] },

  { "name": "AgriTech Alpha", "teamId": "AGR-001", "domainKey": "agritech_rural", "problemStatement": "Crop disease early warning", "ideaDescription": "Crop disease early warning", "teamMembers": ["Adam Sandler", "Betty White", "Chris Evans"] },
  { "name": "AgriTech Beta", "teamId": "AGR-002", "domainKey": "agritech_rural", "problemStatement": "Soil moisture intelligence", "ideaDescription": "Soil moisture intelligence", "teamMembers": ["David Tennant", "Emma Watson"] },
  { "name": "AgriTech Gamma", "teamId": "AGR-003", "domainKey": "agritech_rural", "problemStatement": "Supply chain cold storage", "ideaDescription": "Supply chain cold storage", "teamMembers": ["Fred Rogers", "Gina Torres", "Hugh Jackman"] },
  { "name": "AgriTech Delta", "teamId": "AGR-004", "domainKey": "agritech_rural", "problemStatement": "Market price predictor", "ideaDescription": "Market price predictor", "teamMembers": ["Idris Elba", "Jane Goodall"] },
  { "name": "AgriTech Epsilon", "teamId": "AGR-005", "domainKey": "agritech_rural", "problemStatement": "Drone-based crop mapping", "ideaDescription": "Drone-based crop mapping", "teamMembers": ["Kevin Hart", "Lupita Nyongo", "Morgan Freeman"] },
  { "name": "AgriTech Zeta", "teamId": "AGR-006", "domainKey": "agritech_rural", "problemStatement": "Farm input planner", "ideaDescription": "Farm input planner", "teamMembers": ["Neil Armstrong", "Oprah Winfrey"] },
  { "name": "AgriTech Eta", "teamId": "AGR-007", "domainKey": "agritech_rural", "problemStatement": "Livestock health monitor", "ideaDescription": "Livestock health monitor", "teamMembers": ["Patrick Stewart", "Queen Latifah", "Ryan Reynolds"] },
  { "name": "AgriTech Theta", "teamId": "AGR-008", "domainKey": "agritech_rural", "problemStatement": "Irrigation energy optimizer", "ideaDescription": "Irrigation energy optimizer", "teamMembers": ["Sandra Bullock", "Tom Hanks"] },
  { "name": "AgriTech Iota", "teamId": "AGR-009", "domainKey": "agritech_rural", "problemStatement": "Farm credit scoring", "ideaDescription": "Farm credit scoring", "teamMembers": ["Uma Thurman", "Vin Diesel", "Will Smith"] },
  { "name": "AgriTech Kappa", "teamId": "AGR-010", "domainKey": "agritech_rural", "problemStatement": "Seed quality verifier", "ideaDescription": "Seed quality verifier", "teamMembers": ["Xena Warrior", "Yo-Yo Ma"] },

  { "name": "Smart City Alpha", "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "problemStatement": "Waste route optimization", "ideaDescription": "Waste route optimization", "teamMembers": ["Amanda Seyfried", "Ben Affleck", "Cate Blanchett"] },
  { "name": "Smart City Beta", "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "problemStatement": "Energy leak detection", "ideaDescription": "Energy leak detection", "teamMembers": ["Daniel Craig", "Eva Green"] },
  { "name": "Smart City Gamma", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemStatement": "Water quality alerting", "ideaDescription": "Water quality alerting", "teamMembers": ["Florence Pugh", "Gal Gadot", "Harrison Ford"] },
  { "name": "Smart City Delta", "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "problemStatement": "Traffic signal AI", "ideaDescription": "Traffic signal AI", "teamMembers": ["Ian McKellen", "Jennifer Lawrence"] },
  { "name": "Smart City Epsilon", "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "problemStatement": "Public lighting optimizer", "ideaDescription": "Public lighting optimizer", "teamMembers": ["Keanu Reeves", "Liam Neeson", "Meryl Streep"] },
  { "name": "Smart City Zeta", "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "problemStatement": "Flood risk dashboard", "ideaDescription": "Flood risk dashboard", "teamMembers": ["Natalie Portman", "Owen Wilson"] },
  { "name": "Smart City Eta", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemStatement": "Air quality IoT", "ideaDescription": "Air quality IoT", "teamMembers": ["Priyanka Chopra", "Quincy Jones", "Robert Downey Jr"] },
  { "name": "Smart City Theta", "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "problemStatement": "EV charging planner", "ideaDescription": "EV charging planner", "teamMembers": ["Scarlett Johansson", "Tom Cruise"] },
  { "name": "Smart City Iota", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemStatement": "Building energy audit", "ideaDescription": "Building energy audit", "teamMembers": ["Usain Bolt", "Viola Davis", "Woody Harrelson"] },
  { "name": "Smart City Kappa", "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "problemStatement": "Citizen grievance bot", "ideaDescription": "Citizen grievance bot", "teamMembers": ["Zendaya Coleman", "Aaron Paul"] },

  { "name": "EdTech Alpha", "teamId": "SKL-001", "domainKey": "skills_edtech", "problemStatement": "Adaptive learning paths", "ideaDescription": "Adaptive learning paths", "teamMembers": ["Anne Hathaway", "Brad Pitt", "Charlize Theron"] },
  { "name": "EdTech Beta", "teamId": "SKL-002", "domainKey": "skills_edtech", "problemStatement": "Mock interview coach", "ideaDescription": "Mock interview coach", "teamMembers": ["Denzel Washington", "Emily Blunt"] },
  { "name": "EdTech Gamma", "teamId": "SKL-003", "domainKey": "skills_edtech", "problemStatement": "Peer learning marketplace", "ideaDescription": "Peer learning marketplace", "teamMembers": ["Forest Whitaker", "Gwyneth Paltrow", "Halle Berry"] },
  { "name": "EdTech Delta", "teamId": "SKL-004", "domainKey": "skills_edtech", "problemStatement": "Skill-gap analytics", "ideaDescription": "Skill-gap analytics", "teamMembers": ["Irrfan Khan", "Julia Roberts"] },
  { "name": "EdTech Epsilon", "teamId": "SKL-005", "domainKey": "skills_edtech", "problemStatement": "Mentor matching engine", "ideaDescription": "Mentor matching engine", "teamMembers": ["Kit Harington", "Leslie Jones", "Mark Ruffalo"] },
  { "name": "EdTech Zeta", "teamId": "SKL-006", "domainKey": "skills_edtech", "problemStatement": "Course completion nudges", "ideaDescription": "Course completion nudges", "teamMembers": ["Nicole Kidman", "Orlando Bloom"] },
  { "name": "EdTech Eta", "teamId": "SKL-007", "domainKey": "skills_edtech", "problemStatement": "Exam prep diagnostics", "ideaDescription": "Exam prep diagnostics", "teamMembers": ["Penelope Cruz", "Quentin Tarantino", "Reese Witherspoon"] },
  { "name": "EdTech Theta", "teamId": "SKL-008", "domainKey": "skills_edtech", "problemStatement": "AI rubric scoring", "ideaDescription": "AI rubric scoring", "teamMembers": ["Sean Connery", "Tilda Swinton"] },
  { "name": "EdTech Iota", "teamId": "SKL-009", "domainKey": "skills_edtech", "problemStatement": "Language fluency tracker", "ideaDescription": "Language fluency tracker", "teamMembers": ["Uma Patel", "Viggo Mortensen", "Winona Ryder"] },
  { "name": "EdTech Kappa", "teamId": "SKL-010", "domainKey": "skills_edtech", "problemStatement": "Micro-credential wallet", "ideaDescription": "Micro-credential wallet", "teamMembers": ["Xerxes Patel", "Yara Shahidi"] }
]
```

---

## 4) Scores (per assigned judge)
Submit each payload using the judge’s token with POST /api/scores, or bulk submit with POST /api/scores/bulk using the same array payload.

**Score bands reminder**
- For 15-point criteria: Poor 0–5, Average 6–10, Excellent 11–15
- For 20-point criteria: Poor 0–7, Average 8–14, Excellent 15–20

### Judge JDG-001 (Fintech odd teams)
```json
[
  { "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "FIN-005", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

---

## 4.1) Bulk Scores for All Judges (Admin)
POST /api/scores/bulk/admin

Use the admin token to submit scores for multiple judges in one request.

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

### Judge JDG-002 (Fintech even teams)
```json
[
  { "teamId": "FIN-002", "domainKey": "fintech_ecommerce", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "FIN-004", "domainKey": "fintech_ecommerce", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "FIN-006", "domainKey": "fintech_ecommerce", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "FIN-008", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "FIN-010", "domainKey": "fintech_ecommerce", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

### Judge JDG-003 (Health odd teams)
```json
[
  { "teamId": "HEA-001", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "HEA-005", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Judge JDG-004 (Health even teams)
```json
[
  { "teamId": "HEA-002", "domainKey": "health_biotech", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "HEA-004", "domainKey": "health_biotech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "HEA-006", "domainKey": "health_biotech", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "HEA-008", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "HEA-010", "domainKey": "health_biotech", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

### Judge JDG-005 (AgriTech odd teams)
```json
[
  { "teamId": "AGR-001", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "AGR-005", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Judge JDG-006 (AgriTech even teams)
```json
[
  { "teamId": "AGR-002", "domainKey": "agritech_rural", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "AGR-004", "domainKey": "agritech_rural", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "AGR-006", "domainKey": "agritech_rural", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "AGR-008", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "AGR-010", "domainKey": "agritech_rural", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

### Judge JDG-007 (Smart City odd teams)
```json
[
  { "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Judge JDG-008 (Smart City even teams)
```json
[
  { "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

### Judge JDG-009 (EdTech odd teams)
```json
[
  { "teamId": "SKL-001", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SKL-005", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Judge JDG-010 (EdTech even teams)
```json
[
  { "teamId": "SKL-002", "domainKey": "skills_edtech", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SKL-004", "domainKey": "skills_edtech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SKL-006", "domainKey": "skills_edtech", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SKL-008", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SKL-010", "domainKey": "skills_edtech", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

---

## 5) Round 2 Scores (3 judges, 15 teams)
Use POST /api/round-two/setup first, then each Round 2 judge submits scores for all 15 teams.

### Round 2 Judge JDG-001 (all 15 teams)
```json
[
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 13, "pitchDeliveryQA": 14, "bonus": 3 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },

  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 3 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 13, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },

  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 13, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },

  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 13, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },

  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 13, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Round 2 Judge JDG-002 (all 15 teams)
```json
[
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },

  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },

  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },

  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },

  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 }
]
```

### Round 2 Judge JDG-003 (all 15 teams)
```json
[
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },

  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },

  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },

  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 },

  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 2 }
]
```
