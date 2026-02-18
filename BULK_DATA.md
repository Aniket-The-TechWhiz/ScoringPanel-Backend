# Bulk Seed Data (Judges, Domain Assignments, Teams, Scores)

Base URL: http://localhost:4000

> Use the admin token for all admin endpoints, and the judge token for score submissions.

---

## 1) Bulk Create Judges (11 Internal)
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
  { "name": "Judge 10", "judgeId": "JDG-010", "judgeType": "Internal" },
  { "name": "Judge 11", "judgeId": "JDG-011", "judgeType": "Internal" }
]
```

---

## 1.1) Bulk Create Round 2 Judges (External)
POST /api/judges/bulk
```json
[
  { "name": "Round 2 Judge 01", "judgeId": "JDG-012", "judgeType": "External" },
  { "name": "Round 2 Judge 02", "judgeId": "JDG-013", "judgeType": "External" },
  { "name": "Round 2 Judge 03", "judgeId": "JDG-014", "judgeType": "External" }
]
```

---

## 2) Assign Judges to Domains
POST /api/domain-judges/assign

### View All Domain-Judge Allocations
GET http://localhost:4000/api/allocations

**Headers:**
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

**Response:** Returns all domain-judge assignments and team allocations.

---

### Fintech & E-commerce (2 judges)
```json
{ "domainKey": "fintech_ecommerce", "judgeIds": ["JDG-001", "JDG-002"] }
```

### Health & BioTech (2 judges)
```json
{ "domainKey": "health_biotech", "judgeIds": ["JDG-003", "JDG-004"] }
```

### AgriTech & Rural (2 judges)
```json
{ "domainKey": "agritech_rural", "judgeIds": ["JDG-005", "JDG-006"] }
```

### Skills & EdTech (2 judges)
```json
{ "domainKey": "skills_edtech", "judgeIds": ["JDG-009", "JDG-010"] }
```

---

## 2.1) Setup Selective Allocation for Sustainable Smart Cities
POST /api/selective-allocations

### Sustainable Smart Cities (Selective Allocation)
**Slot 1**: 2 judges (JDG-007, JDG-008) score 10 teams together  
**Slot 2**: 1 judge (JDG-011) scores remaining 5 teams

```json
{
  "domainKey": "sustainable_smart_cities",
  "slot1Teams": ["SUS-001", "SUS-002", "SUS-003", "SUS-004", "SUS-005", "SUS-006", "SUS-007", "SUS-008", "SUS-009", "SUS-010"],
  "slot1Judges": ["JDG-007", "JDG-008"],
  "slot2Judges": ["JDG-011"]
}
```

**Note**: 
- **Slot 1**: Each of the 2 judges (JDG-007, JDG-008) will score all 10 teams individually. The final score for each team will be the average of the 2 judges' scores.
- **Slot 2**: Judge JDG-011 will score the remaining 5 teams (SUS-011 to SUS-015) normally (one judge, one score).

---

## 3) Bulk Create Teams (15 per domain, 75 total)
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
  { "name": "FinTech Lambda", "teamId": "FIN-011", "domainKey": "fintech_ecommerce", "problemStatement": "Crypto payment gateway", "ideaDescription": "Crypto payment gateway", "teamMembers": ["Zara Khan", "Andrew Lee"] },
  { "name": "FinTech Mu", "teamId": "FIN-012", "domainKey": "fintech_ecommerce", "problemStatement": "Digital wallet for unbanked", "ideaDescription": "Digital wallet for unbanked", "teamMembers": ["Bella Rose", "Carlos Chen", "Dina Ali"] },
  { "name": "FinTech Nu", "teamId": "FIN-013", "domainKey": "fintech_ecommerce", "problemStatement": "Smart contract escrow", "ideaDescription": "Smart contract escrow", "teamMembers": ["Eli Fox", "Faye Lin"] },
  { "name": "FinTech Xi", "teamId": "FIN-014", "domainKey": "fintech_ecommerce", "problemStatement": "Peer-to-peer lending", "ideaDescription": "Peer-to-peer lending", "teamMembers": ["Gabe Stone", "Hannah Wu", "Ian Brooks"] },
  { "name": "FinTech Omicron", "teamId": "FIN-015", "domainKey": "fintech_ecommerce", "problemStatement": "Subscription billing optimizer", "ideaDescription": "Subscription billing optimizer", "teamMembers": ["Jake Park", "Kira Patel"] },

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
  { "name": "Health Bio Lambda", "teamId": "HEA-011", "domainKey": "health_biotech", "problemStatement": "Mental health chatbot", "ideaDescription": "Mental health chatbot", "teamMembers": ["Zane Grey", "Amy Chen"] },
  { "name": "Health Bio Mu", "teamId": "HEA-012", "domainKey": "health_biotech", "problemStatement": "Vaccine cold chain tracker", "ideaDescription": "Vaccine cold chain tracker", "teamMembers": ["Brian Lee", "Clara Fox", "Dean Park"] },
  { "name": "Health Bio Nu", "teamId": "HEA-013", "domainKey": "health_biotech", "problemStatement": "Patient transport optimizer", "ideaDescription": "Patient transport optimizer", "teamMembers": ["Eva Stone", "Fred Khan"] },
  { "name": "Health Bio Xi", "teamId": "HEA-014", "domainKey": "health_biotech", "problemStatement": "Prescription error detector", "ideaDescription": "Prescription error detector", "teamMembers": ["Gary Wu", "Holly Chen", "Isaac Brooks"] },
  { "name": "Health Bio Omicron", "teamId": "HEA-015", "domainKey": "health_biotech", "problemStatement": "Remote surgery assistant", "ideaDescription": "Remote surgery assistant", "teamMembers": ["Julia Park", "Kevin Patel"] },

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
  { "name": "AgriTech Lambda", "teamId": "AGR-011", "domainKey": "agritech_rural", "problemStatement": "Weather prediction AI", "ideaDescription": "Weather prediction AI", "teamMembers": ["Zoe Kim", "Alex Chen"] },
  { "name": "AgriTech Mu", "teamId": "AGR-012", "domainKey": "agritech_rural", "problemStatement": "Organic certification tracker", "ideaDescription": "Organic certification tracker", "teamMembers": ["Blake Stone", "Chloe Wu", "Dylan Park"] },
  { "name": "AgriTech Nu", "teamId": "AGR-013", "domainKey": "agritech_rural", "problemStatement": "Farm equipment marketplace", "ideaDescription": "Farm equipment marketplace", "teamMembers": ["Ethan Fox", "Freya Lee"] },
  { "name": "AgriTech Xi", "teamId": "AGR-014", "domainKey": "agritech_rural", "problemStatement": "Harvest yield predictor", "ideaDescription": "Harvest yield predictor", "teamMembers": ["George Khan", "Hanna Chen", "Ivan Brooks"] },
  { "name": "AgriTech Omicron", "teamId": "AGR-015", "domainKey": "agritech_rural", "problemStatement": "Rural logistics optimizer", "ideaDescription": "Rural logistics optimizer", "teamMembers": ["Jade Park", "Kyle Patel"] },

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
  { "name": "Smart City Lambda", "teamId": "SUS-011", "domainKey": "sustainable_smart_cities", "problemStatement": "Green roof monitoring", "ideaDescription": "Green roof monitoring", "teamMembers": ["Zara Kim", "Adam Chen"] },
  { "name": "Smart City Mu", "teamId": "SUS-012", "domainKey": "sustainable_smart_cities", "problemStatement": "Noise pollution tracker", "ideaDescription": "Noise pollution tracker", "teamMembers": ["Beth Stone", "Colin Wu", "Dora Park"] },
  { "name": "Smart City Nu", "teamId": "SUS-013", "domainKey": "sustainable_smart_cities", "problemStatement": "Smart bins network", "ideaDescription": "Smart bins network", "teamMembers": ["Evan Fox", "Faith Lee"] },
  { "name": "Smart City Xi", "teamId": "SUS-014", "domainKey": "sustainable_smart_cities", "problemStatement": "Urban heat island mapper", "ideaDescription": "Urban heat island mapper", "teamMembers": ["Greg Khan", "Helen Chen", "Igor Brooks"] },
  { "name": "Smart City Omicron", "teamId": "SUS-015", "domainKey": "sustainable_smart_cities", "problemStatement": "Pedestrian safety AI", "ideaDescription": "Pedestrian safety AI", "teamMembers": ["Jane Park", "Kurt Patel"] },

  { "name": "EdTech Alpha", "teamId": "SKL-001", "domainKey": "skills_edtech", "problemStatement": "Adaptive learning paths", "ideaDescription": "Adaptive learning paths", "teamMembers": ["Anne Hathaway", "Brad Pitt", "Charlize Theron"] },
  { "name": "EdTech Beta", "teamId": "SKL-002", "domainKey": "skills_edtech", "problemStatement": "Mock interview coach", "ideaDescription": "Mock interview coach", "teamMembers": ["Denzel Washington", "Emily Blunt"] },
  { "name": "EdTech Gamma", "teamId": "SKL-003", "domainKey": "skills_edtech", "problemStatement": "Peer learning marketplace", "ideaDescription": "Peer learning marketplace", "teamMembers": ["Forest Whitaker", "Gwyneth Paltrow", "Halle Berry"] },
  { "name": "EdTech Delta", "teamId": "SKL-004", "domainKey": "skills_edtech", "problemStatement": "Skill-gap analytics", "ideaDescription": "Skill-gap analytics", "teamMembers": ["Irrfan Khan", "Julia Roberts"] },
  { "name": "EdTech Epsilon", "teamId": "SKL-005", "domainKey": "skills_edtech", "problemStatement": "Mentor matching engine", "ideaDescription": "Mentor matching engine", "teamMembers": ["Kit Harington", "Leslie Jones", "Mark Ruffalo"] },
  { "name": "EdTech Zeta", "teamId": "SKL-006", "domainKey": "skills_edtech", "problemStatement": "Course completion nudges", "ideaDescription": "Course completion nudges", "teamMembers": ["Nicole Kidman", "Orlando Bloom"] },
  { "name": "EdTech Eta", "teamId": "SKL-007", "domainKey": "skills_edtech", "problemStatement": "Exam prep diagnostics", "ideaDescription": "Exam prep diagnostics", "teamMembers": ["Penelope Cruz", "Quentin Tarantino", "Reese Witherspoon"] },
  { "name": "EdTech Theta", "teamId": "SKL-008", "domainKey": "skills_edtech", "problemStatement": "AI rubric scoring", "ideaDescription": "AI rubric scoring", "teamMembers": ["Sean Connery", "Tilda Swinton"] },
  { "name": "EdTech Iota", "teamId": "SKL-009", "domainKey": "skills_edtech", "problemStatement": "Language fluency tracker", "ideaDescription": "Language fluency tracker", "teamMembers": ["Uma Patel", "Viggo Mortensen", "Winona Ryder"] },
  { "name": "EdTech Kappa", "teamId": "SKL-010", "domainKey": "skills_edtech", "problemStatement": "Micro-credential wallet", "ideaDescription": "Micro-credential wallet", "teamMembers": ["Xerxes Patel", "Yara Shahidi"] },
  { "name": "EdTech Lambda", "teamId": "SKL-011", "domainKey": "skills_edtech", "problemStatement": "Virtual lab simulator", "ideaDescription": "Virtual lab simulator", "teamMembers": ["Zack Kim", "Anna Chen"] },
  { "name": "EdTech Mu", "teamId": "SKL-012", "domainKey": "skills_edtech", "problemStatement": "Study group matcher", "ideaDescription": "Study group matcher", "teamMembers": ["Ben Stone", "Casey Wu", "Drew Park"] },
  { "name": "EdTech Nu", "teamId": "SKL-013", "domainKey": "skills_edtech", "problemStatement": "Career path predictor", "ideaDescription": "Career path predictor", "teamMembers": ["Ella Fox", "Frank Lee"] },
  { "name": "EdTech Xi", "teamId": "SKL-014", "domainKey": "skills_edtech", "problemStatement": "Plagiarism detector AI", "ideaDescription": "Plagiarism detector AI", "teamMembers": ["Grace Khan", "Henry Chen", "Iris Brooks"] },
  { "name": "EdTech Omicron", "teamId": "SKL-015", "domainKey": "skills_edtech", "problemStatement": "Interactive coding tutor", "ideaDescription": "Interactive coding tutor", "teamMembers": ["James Park", "Kelly Patel"] }
]
```

---

## 4) Scores (per assigned judge)
Submit each payload using the judge’s token with POST /api/scores, or bulk submit with POST /api/scores/bulk using the same array payload.

**Score bands reminder**
- For 15-point criteria: Poor 0–5, Average 6–10, Excellent 11–15
- For 20-point criteria: Poor 0–7, Average 8–14, Excellent 15–20

### Judge JDG-001 (Fintech - 8 teams)
```json
[
  { "teamId": "FIN-001", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "FIN-005", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "FIN-011", "domainKey": "fintech_ecommerce", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "FIN-013", "domainKey": "fintech_ecommerce", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "FIN-015", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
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

### Judge JDG-002 (Fintech - 7 teams)
```json
[
  { "teamId": "FIN-002", "domainKey": "fintech_ecommerce", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "FIN-004", "domainKey": "fintech_ecommerce", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "FIN-006", "domainKey": "fintech_ecommerce", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "FIN-008", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "FIN-010", "domainKey": "fintech_ecommerce", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "FIN-012", "domainKey": "fintech_ecommerce", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "FIN-014", "domainKey": "fintech_ecommerce", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-003 (Health - 8 teams)
```json
[
  { "teamId": "HEA-001", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "HEA-005", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "HEA-011", "domainKey": "health_biotech", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "HEA-013", "domainKey": "health_biotech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "HEA-015", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-004 (Health - 7 teams)
```json
[
  { "teamId": "HEA-002", "domainKey": "health_biotech", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "HEA-004", "domainKey": "health_biotech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "HEA-006", "domainKey": "health_biotech", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "HEA-008", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "HEA-010", "domainKey": "health_biotech", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "HEA-012", "domainKey": "health_biotech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "HEA-014", "domainKey": "health_biotech", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-005 (AgriTech - 8 teams)
```json
[
  { "teamId": "AGR-001", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "AGR-005", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "AGR-011", "domainKey": "agritech_rural", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "AGR-013", "domainKey": "agritech_rural", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "AGR-015", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-006 (AgriTech - 7 teams)
```json
[
  { "teamId": "AGR-002", "domainKey": "agritech_rural", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "AGR-004", "domainKey": "agritech_rural", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "AGR-006", "domainKey": "agritech_rural", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "AGR-008", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "AGR-010", "domainKey": "agritech_rural", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "AGR-012", "domainKey": "agritech_rural", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "AGR-014", "domainKey": "agritech_rural", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-007 (Sustainable Smart Cities - ALL 10 teams, Slot 1)
```json
[
  { "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 10, "bonus": 2 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 2 },
  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-008 (Sustainable Smart Cities - ALL 10 teams, Slot 1)
```json
[
  { "teamId": "SUS-001", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 10, "bonus": 2 },
  { "teamId": "SUS-002", "domainKey": "sustainable_smart_cities", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 11, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 1 },
  { "teamId": "SUS-004", "domainKey": "sustainable_smart_cities", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SUS-005", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "SUS-006", "domainKey": "sustainable_smart_cities", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 1 },
  { "teamId": "SUS-008", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "SUS-010", "domainKey": "sustainable_smart_cities", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 }
]
```

### Judge JDG-011 (Sustainable Smart Cities - Slot 2, 5 teams)
```json
[
  { "teamId": "SUS-011", "domainKey": "sustainable_smart_cities", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "SUS-012", "domainKey": "sustainable_smart_cities", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "SUS-013", "domainKey": "sustainable_smart_cities", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 },
  { "teamId": "SUS-014", "domainKey": "sustainable_smart_cities", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 11, "marketImpactPotential": 9, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SUS-015", "domainKey": "sustainable_smart_cities", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 }
]
```

### Judge JDG-009 (EdTech - 8 teams)
```json
[
  { "teamId": "SKL-001", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 11, "bonus": 3 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 16, "marketImpactPotential": 12, "technologyDomainRelevance": 13, "pitchDeliveryQA": 12, "bonus": 2 },
  { "teamId": "SKL-005", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 18, "feasibilityPracticality": 16, "marketImpactPotential": 14, "technologyDomainRelevance": 12, "pitchDeliveryQA": 13, "bonus": 2 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 13, "innovationCreativity": 17, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SKL-011", "domainKey": "skills_edtech", "problemIdentification": 11, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 12, "technologyDomainRelevance": 11, "pitchDeliveryQA": 11, "bonus": 2 },
  { "teamId": "SKL-013", "domainKey": "skills_edtech", "problemIdentification": 12, "innovationCreativity": 16, "feasibilityPracticality": 15, "marketImpactPotential": 13, "technologyDomainRelevance": 12, "pitchDeliveryQA": 12, "bonus": 3 },
  { "teamId": "SKL-015", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

### Judge JDG-010 (EdTech - 7 teams)
```json
[
  { "teamId": "SKL-002", "domainKey": "skills_edtech", "problemIdentification": 8, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SKL-004", "domainKey": "skills_edtech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SKL-006", "domainKey": "skills_edtech", "problemIdentification": 7, "innovationCreativity": 11, "feasibilityPracticality": 12, "marketImpactPotential": 8, "technologyDomainRelevance": 10, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SKL-008", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 12, "feasibilityPracticality": 13, "marketImpactPotential": 9, "technologyDomainRelevance": 10, "pitchDeliveryQA": 8, "bonus": 1 },
  { "teamId": "SKL-010", "domainKey": "skills_edtech", "problemIdentification": 8, "innovationCreativity": 14, "feasibilityPracticality": 13, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 2 },
  { "teamId": "SKL-012", "domainKey": "skills_edtech", "problemIdentification": 9, "innovationCreativity": 13, "feasibilityPracticality": 12, "marketImpactPotential": 10, "technologyDomainRelevance": 9, "pitchDeliveryQA": 9, "bonus": 1 },
  { "teamId": "SKL-014", "domainKey": "skills_edtech", "problemIdentification": 10, "innovationCreativity": 15, "feasibilityPracticality": 14, "marketImpactPotential": 11, "technologyDomainRelevance": 10, "pitchDeliveryQA": 10, "bonus": 2 }
]
```

---

## 5) Round 2 Setup and Scoring

### 5.1) Initialize Round 2 (Create allocation for top 3 teams per domain)
POST /api/round-two/setup

> This endpoint automatically creates Round 2 allocations for the top 3 teams from each domain based on Round 1 results.

### Headers
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

### Response
```json
{
  "message": "Round 2 setup completed successfully",
  "allocationsCreated": 15,
  "teams": [
    {
      "teamId": "FIN-007",
      "teamName": "FinTech Eta",
      "domainKey": "fintech_ecommerce",
      "totalScore": 88.2,
      "rank": 1
    },
    {
      "teamId": "FIN-009",
      "teamName": "FinTech Iota",
      "domainKey": "fintech_ecommerce",
      "totalScore": 87.1,
      "rank": 2
    },
    {
      "teamId": "FIN-003",
      "teamName": "FinTech Gamma",
      "domainKey": "fintech_ecommerce",
      "totalScore": 86.3,
      "rank": 3
    },
    {
      "teamId": "HEA-007",
      "teamName": "Health Bio Eta",
      "domainKey": "health_biotech",
      "totalScore": 88.1,
      "rank": 1
    },
    {
      "teamId": "HEA-009",
      "teamName": "Health Bio Iota",
      "domainKey": "health_biotech",
      "totalScore": 86.3,
      "rank": 2
    },
    {
      "teamId": "HEA-003",
      "teamName": "Health Bio Gamma",
      "domainKey": "health_biotech",
      "totalScore": 85.9,
      "rank": 3
    },
    {
      "teamId": "AGR-007",
      "teamName": "AgriTech Eta",
      "domainKey": "agritech_rural",
      "totalScore": 88.2,
      "rank": 1
    },
    {
      "teamId": "AGR-009",
      "teamName": "AgriTech Iota",
      "domainKey": "agritech_rural",
      "totalScore": 86.4,
      "rank": 2
    },
    {
      "teamId": "AGR-003",
      "teamName": "AgriTech Gamma",
      "domainKey": "agritech_rural",
      "totalScore": 85.9,
      "rank": 3
    },
    {
      "teamId": "SUS-007",
      "teamName": "Smart City Eta",
      "domainKey": "sustainable_smart_cities",
      "totalScore": 88.1,
      "rank": 1
    },
    {
      "teamId": "SUS-009",
      "teamName": "Smart City Iota",
      "domainKey": "sustainable_smart_cities",
      "totalScore": 86.5,
      "rank": 2
    },
    {
      "teamId": "SUS-003",
      "teamName": "Smart City Gamma",
      "domainKey": "sustainable_smart_cities",
      "totalScore": 86.3,
      "rank": 3
    },
    {
      "teamId": "SKL-007",
      "teamName": "EdTech Eta",
      "domainKey": "skills_edtech",
      "totalScore": 88,
      "rank": 1
    },
    {
      "teamId": "SKL-009",
      "teamName": "EdTech Iota",
      "domainKey": "skills_edtech",
      "totalScore": 86.9,
      "rank": 2
    },
    {
      "teamId": "SKL-003",
      "teamName": "EdTech Gamma",
      "domainKey": "skills_edtech",
      "totalScore": 86.5,
      "rank": 3
    }
  ]
}
```

### Notes
- Automatically selects top 3 teams from each of the 5 domains (15 teams total)
- Must be called before Round 2 judges can submit scores
- Only needs to be called once
- Creates assignments for all 3 Round 2 judges (JDG-012, JDG-013, JDG-014)

---

## 5.2) Get Round 2 Results (Top 3 teams per domain)
GET /api/round-two/results

### Headers
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

### Response
Returns the same team list as setup, showing which teams qualified for Round 2.

---

## 5.3) Bulk Scores for Round 2 (Admin)
POST /api/scores/bulk/admin

> Use the admin token to submit all Round 2 scores for multiple judges in one request.

**Score bands reminder**
- For 15-point criteria: Poor 0–5, Average 6–10, Excellent 11–15
- For 20-point criteria: Poor 0–7, Average 8–14, Excellent 15–20

### Round 2 Judge JDG-012 (all 15 qualified teams)
```json
[
  { "judgeId": "JDG-012", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 12.5, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 14.3, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 14.2, "bonus": 2.8 },
  { "judgeId": "JDG-012", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 13.4, "innovationCreativity": 17.5, "feasibilityPracticality": 15.3, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.4, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.4, "feasibilityPracticality": 15.1, "marketImpactPotential": 12.3, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.3, "bonus": 2.2 },

  { "judgeId": "JDG-012", "teamId": "HEA-007", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.4, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 13.4, "bonus": 2.9 },
  { "judgeId": "JDG-012", "teamId": "HEA-009", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 13.5, "innovationCreativity": 18.3, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.2, "technologyDomainRelevance": 13.2, "pitchDeliveryQA": 12.1, "bonus": 2.3 },
  { "judgeId": "JDG-012", "teamId": "HEA-003", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 11.3, "innovationCreativity": 16.2, "feasibilityPracticality": 15.3, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 },

  { "judgeId": "JDG-012", "teamId": "AGR-007", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 12.4, "innovationCreativity": 17.3, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 13.3, "bonus": 2.2 },
  { "judgeId": "JDG-012", "teamId": "AGR-009", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 13.3, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "AGR-003", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 11.4, "innovationCreativity": 16.3, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.9 },

  { "judgeId": "JDG-012", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 12.2, "innovationCreativity": 17.4, "feasibilityPracticality": 16.1, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 13.2, "innovationCreativity": 18.1, "feasibilityPracticality": 16.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 15.1, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 },

  { "judgeId": "JDG-012", "teamId": "SKL-007", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 12.1, "innovationCreativity": 17.3, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.1, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "SKL-009", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 13.2, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-012", "teamId": "SKL-003", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 11.3, "innovationCreativity": 16.4, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 }
]
```

### Round 2 Judge JDG-013 (all 15 qualified teams)
```json
[
  { "judgeId": "JDG-013", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 10.3, "innovationCreativity": 15.2, "feasibilityPracticality": 14.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.3, "bonus": 2.1 },
  { "judgeId": "JDG-013", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 11.2, "bonus": 1.2 },
  { "judgeId": "JDG-013", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 10.1, "innovationCreativity": 15.4, "feasibilityPracticality": 13.2, "marketImpactPotential": 11.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 11.2, "bonus": 2.1 },

  { "judgeId": "JDG-013", "teamId": "HEA-007", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 10.2, "innovationCreativity": 16.1, "feasibilityPracticality": 14.3, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-013", "teamId": "HEA-009", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 11.3, "innovationCreativity": 16.2, "feasibilityPracticality": 14.1, "marketImpactPotential": 11.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 11.1, "bonus": 1.1 },
  { "judgeId": "JDG-013", "teamId": "HEA-003", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 10.2, "innovationCreativity": 15.3, "feasibilityPracticality": 13.1, "marketImpactPotential": 11.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 11.2, "bonus": 2.1 },

  { "judgeId": "JDG-013", "teamId": "AGR-007", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 10.1, "innovationCreativity": 16.2, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-013", "teamId": "AGR-009", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.1, "feasibilityPracticality": 14.1, "marketImpactPotential": 11.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 11.2, "bonus": 1.2 },
  { "judgeId": "JDG-013", "teamId": "AGR-003", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 10.2, "innovationCreativity": 15.3, "feasibilityPracticality": 13.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 11.2, "bonus": 2.1 },

  { "judgeId": "JDG-013", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 10.1, "innovationCreativity": 16.2, "feasibilityPracticality": 14.1, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-013", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.1, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 11.2, "bonus": 1.1 },
  { "judgeId": "JDG-013", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 10.1, "innovationCreativity": 15.2, "feasibilityPracticality": 13.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 11.2, "bonus": 2.1 },

  { "judgeId": "JDG-013", "teamId": "SKL-007", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 10.2, "innovationCreativity": 16.1, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-013", "teamId": "SKL-009", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 11.1, "innovationCreativity": 16.1, "feasibilityPracticality": 14.2, "marketImpactPotential": 11.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 11.1, "bonus": 1.1 },
  { "judgeId": "JDG-013", "teamId": "SKL-003", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 10.2, "innovationCreativity": 15.2, "feasibilityPracticality": 13.2, "marketImpactPotential": 11.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 11.2, "bonus": 2.1 }
]
```

### Round 2 Judge JDG-014 (all 15 qualified teams)
```json
[
  { "judgeId": "JDG-014", "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 11.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },

  { "judgeId": "JDG-014", "teamId": "HEA-007", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "HEA-009", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "HEA-003", "domainKey": "health_biotech", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },

  { "judgeId": "JDG-014", "teamId": "AGR-007", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "AGR-009", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "AGR-003", "domainKey": "agritech_rural", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },

  { "judgeId": "JDG-014", "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },

  { "judgeId": "JDG-014", "teamId": "SKL-007", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "SKL-009", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 12.3, "innovationCreativity": 17.2, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "judgeId": "JDG-014", "teamId": "SKL-003", "domainKey": "skills_edtech", "round": "Round 2", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 14.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 }
]
```

### Notes
- `round` is required and must be "Round 2"
- All scores use decimal format
- All 3 judges score the same 15 qualified teams
- Each judge provides independent evaluation
- Average of the 3 judges' scores determines final Round 2 rankings

---

## 5.4) Get Round 2 Scores (per judge)
GET /api/scores/my/round-two

### Headers
```
Authorization: Bearer {judge-token}
Content-Type: application/json
```

### Response
```json
[
  {
    "_id": "69954ee3bb630f3266c7d1a0",
    "judge": "60d5ec8f1234567890abcdef",
    "judgeId": "JDG-011",
    "team": "60d5ec8f1234567890abcdef",
    "teamId": "FIN-007",
    "teamName": "FinTech Eta",
    "domainKey": "fintech_ecommerce",
    "problemIdentification": 12.5,
    "innovationCreativity": 18.2,
    "feasibilityPracticality": 16.1,
    "marketImpactPotential": 14.3,
    "technologyDomainRelevance": 13.1,
    "pitchDeliveryQA": 14.2,
    "bonus": 2.8,
    "total": 104.4,
    "createdAt": "2026-02-18T06:15:30.123Z",
    "updatedAt": "2026-02-18T06:15:30.123Z"
  },
  {
    "_id": "69954ee3bb630f3266c7d1a1",
    "judge": "60d5ec8f1234567890abcdef",
    "judgeId": "JDG-011",
    "team": "60d5ec8f1234567890abcdef",
    "teamId": "FIN-009",
    "teamName": "FinTech Iota",
    "domainKey": "fintech_ecommerce",
    "problemIdentification": 13.4,
    "innovationCreativity": 17.5,
    "feasibilityPracticality": 15.3,
    "marketImpactPotential": 13.2,
    "technologyDomainRelevance": 12.1,
    "pitchDeliveryQA": 13.4,
    "bonus": 2.1,
    "total": 101.0,
    "createdAt": "2026-02-18T06:15:31.456Z",
    "updatedAt": "2026-02-18T06:15:31.456Z"
  }
]
```

---

## 5.5) Get All Round 2 Teams Scores (Admin - Final Rankings)
GET /api/scores/round-two/teams

### Headers
```
Authorization: Bearer {admin-token}
Content-Type: application/json
```

### Response
```json
[
  {
    "teamId": "FIN-007",
    "teamName": "FinTech Eta",
    "domainKey": "fintech_ecommerce",
    "round1Total": 88.2,
    "round1Rank": 1,
    "round2Average": 102.2,
    "judgesCount": 3,
    "scores": [
      { "judgeId": "JDG-011", "total": 104.4 },
      { "judgeId": "JDG-013", "total": 101.2 },
      { "judgeId": "JDG-014", "total": 101.0 }
    ]
  },
  {
    "teamId": "FIN-009",
    "teamName": "FinTech Iota",
    "domainKey": "fintech_ecommerce",
    "round1Total": 87.1,
    "round1Rank": 2,
    "round2Average": 99.8,
    "judgesCount": 3,
    "scores": [
      { "judgeId": "JDG-011", "total": 101.0 },
      { "judgeId": "JDG-013", "total": 99.5 },
      { "judgeId": "JDG-014", "total": 98.9 }
    ]
  }
]
```

---

## 5.6) Submit Round 2 Scores per Judge (Judge Token)
POST /api/scores/round-two/bulk

### Headers
```
Authorization: Bearer {judge-token}
Content-Type: application/json
```

### Payload (15 teams, same format as bulk admin but without judgeId)
```json
[
  { "teamId": "FIN-007", "domainKey": "fintech_ecommerce", "problemIdentification": 12.5, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 14.3, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 14.2, "bonus": 2.8 },
  { "teamId": "FIN-009", "domainKey": "fintech_ecommerce", "problemIdentification": 13.4, "innovationCreativity": 17.5, "feasibilityPracticality": 15.3, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.4, "bonus": 2.1 },
  { "teamId": "FIN-003", "domainKey": "fintech_ecommerce", "problemIdentification": 11.2, "innovationCreativity": 16.4, "feasibilityPracticality": 15.1, "marketImpactPotential": 12.3, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 12.3, "bonus": 2.2 },
  { "teamId": "HEA-007", "domainKey": "health_biotech", "problemIdentification": 12.3, "innovationCreativity": 17.4, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.3, "pitchDeliveryQA": 13.4, "bonus": 2.9 },
  { "teamId": "HEA-009", "domainKey": "health_biotech", "problemIdentification": 13.5, "innovationCreativity": 18.3, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.2, "technologyDomainRelevance": 13.2, "pitchDeliveryQA": 12.1, "bonus": 2.3 },
  { "teamId": "HEA-003", "domainKey": "health_biotech", "problemIdentification": 11.3, "innovationCreativity": 16.2, "feasibilityPracticality": 15.3, "marketImpactPotential": 12.1, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 },
  { "teamId": "AGR-007", "domainKey": "agritech_rural", "problemIdentification": 12.4, "innovationCreativity": 17.3, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.2, "pitchDeliveryQA": 13.3, "bonus": 2.2 },
  { "teamId": "AGR-009", "domainKey": "agritech_rural", "problemIdentification": 13.3, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "teamId": "AGR-003", "domainKey": "agritech_rural", "problemIdentification": 11.4, "innovationCreativity": 16.3, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.1, "pitchDeliveryQA": 12.1, "bonus": 2.9 },
  { "teamId": "SUS-007", "domainKey": "sustainable_smart_cities", "problemIdentification": 12.2, "innovationCreativity": 17.4, "feasibilityPracticality": 16.1, "marketImpactPotential": 13.1, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.2, "bonus": 2.1 },
  { "teamId": "SUS-009", "domainKey": "sustainable_smart_cities", "problemIdentification": 13.2, "innovationCreativity": 18.1, "feasibilityPracticality": 16.2, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "teamId": "SUS-003", "domainKey": "sustainable_smart_cities", "problemIdentification": 11.2, "innovationCreativity": 16.3, "feasibilityPracticality": 15.1, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 },
  { "teamId": "SKL-007", "domainKey": "skills_edtech", "problemIdentification": 12.1, "innovationCreativity": 17.3, "feasibilityPracticality": 16.2, "marketImpactPotential": 13.2, "technologyDomainRelevance": 12.1, "pitchDeliveryQA": 13.1, "bonus": 2.1 },
  { "teamId": "SKL-009", "domainKey": "skills_edtech", "problemIdentification": 13.2, "innovationCreativity": 18.2, "feasibilityPracticality": 16.1, "marketImpactPotential": 12.1, "technologyDomainRelevance": 13.1, "pitchDeliveryQA": 12.1, "bonus": 2.1 },
  { "teamId": "SKL-003", "domainKey": "skills_edtech", "problemIdentification": 11.3, "innovationCreativity": 16.4, "feasibilityPracticality": 15.2, "marketImpactPotential": 12.2, "technologyDomainRelevance": 11.2, "pitchDeliveryQA": 12.2, "bonus": 2.8 }
]
```

---

### Notes
- All 3 Round 2 judges (JDG-012, JDG-013, JDG-014) score the same 15 qualified teams
- Each judge provides independent evaluation with decimal scores
- Average of the 3 judges' scores determines final Round 2 rankings
- Must call POST /api/round-two/setup before Round 2 scoring begins
