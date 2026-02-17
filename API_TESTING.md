# API Testing Guide (Postman)

Base URL: http://localhost:4000

Set header for all requests with a JSON body:
Content-Type: application/json

## Authentication

### 1) Bootstrap Admin (first time only)
POST /api/auth/admin/bootstrap
Body:
{
  "name": "Admin User",
  "judgeId": "ADMIN-001"
}

### 2) Login (Admin)
POST /api/auth/login
Body:
{
  "judgeId": "ADMIN-001"
}

### 3) Login (Judge)
POST /api/auth/login
Body:
{
  "judgeId": "JDG-001"
}

Response includes token. Use in Authorization header:
Authorization: Bearer <token>

## Admin APIs

### Create Judge
POST /api/auth/judges
Body:
{
  "name": "Judge One",
  "judgeId": "JDG-001",
  "judgeType": "Internal"
}

### Delete Admin
DELETE /api/auth/admin

### List Judges
GET /api/judges

### Delete All Judges
DELETE /api/judges

### Bulk Create Judges
POST /api/judges/bulk
Body (array):
[
  { "name": "Judge One", "judgeId": "JDG-001", "judgeType": "Internal" },
  { "name": "Judge Two", "judgeId": "JDG-002", "judgeType": "Internal" }
]

Body (object):
{
  "judges": [
    { "name": "Judge One", "judgeId": "JDG-001", "judgeType": "Internal" },
    { "name": "Judge Two", "judgeId": "JDG-002", "judgeType": "Internal" }
  ]
}

### Update Judge
PUT /api/judges/:id
Body:
{
  "name": "Judge One Updated",
  "judgeId": "JDG-001A",
  "judgeType": "Internal"
}

### Delete Judge
DELETE /api/judges/:id

### List Domains
GET /api/domains

### Create Team
POST /api/teams
Body:
{
  "name": "Team Alpha",
  "teamId": "TEAM-001",
  "domainKey": "fintech_ecommerce",
  "problemStatement": "Smart checkout fraud detection",
  "ideaDescription": "AI-driven fraud detection for online checkout flows",
  "teamMembers": ["Alice Johnson", "Bob Smith", "Charlie Davis"]
}

### List Teams
GET /api/teams

### Delete All Teams
DELETE /api/teams

### Bulk Create Teams
POST /api/teams/bulk
Body (array):
[
  { "name": "Team Alpha", "teamId": "TEAM-001", "domainKey": "fintech_ecommerce", "problemStatement": "Smart checkout fraud detection", "ideaDescription": "AI-driven fraud detection for online checkout flows", "teamMembers": ["Alice Johnson", "Bob Smith", "Charlie Davis"] },
  { "name": "Team Beta", "teamId": "TEAM-002", "domainKey": "fintech_ecommerce", "problemStatement": "Instant micro-loans for merchants", "ideaDescription": "Micro-lending engine for small merchants", "teamMembers": ["Diana Prince", "Ethan Hunt"] }
]

Body (object):
{
  "teams": [
    { "name": "Team Alpha", "teamId": "TEAM-001", "domainKey": "fintech_ecommerce", "problemStatement": "Smart checkout fraud detection", "ideaDescription": "AI-driven fraud detection for online checkout flows", "teamMembers": ["Alice Johnson", "Bob Smith", "Charlie Davis"] },
    { "name": "Team Beta", "teamId": "TEAM-002", "domainKey": "fintech_ecommerce", "problemStatement": "Instant micro-loans for merchants", "ideaDescription": "Micro-lending engine for small merchants", "teamMembers": ["Diana Prince", "Ethan Hunt"] }
  ]
}

### Get Team
GET /api/teams/:id

### Update Team
PUT /api/teams/:id
Body:
{
  "name": "Team Alpha Updated"
}

### Delete Team
DELETE /api/teams/:id

### Assign Judges to Domain (auto distribute teams)
POST /api/domain-judges/assign
Body:
{
  "domainKey": "fintech_ecommerce",
  "judgeIds": ["JDG-001", "JDG-002"]
}

### List Allocations
GET /api/allocations

### Delete Allocation
DELETE /api/allocations/:id

### List Scores (Admin)
GET /api/scores?domainKey=fintech_ecommerce

### List Teams with Scores by Domain (Admin)
GET /api/scores/domain/fintech_ecommerce/teams

### List Scores for Team (Admin)
GET /api/scores/team/TEAM-001?domainKey=fintech_ecommerce

### Judge Score Counts (Admin)
GET /api/scores/judges/count

Filter by domain:
GET /api/scores/judges/count?domainKey=fintech_ecommerce

### Bulk Scores for All Judges (Admin)
POST /api/scores/bulk/admin
Body (array):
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

### Calculate Round One Results (Admin)
POST /api/results/round-one/calculate
Body: {}

Response returns ranked teams per domain (all positions) based on:
1) Total score sum
2) Innovation & Creativity sum (tie-breaker)
3) Market/Impact Potential sum (tie-breaker)

### List Round One Results (Admin)
GET /api/results/round-one

Filter by domain:
GET /api/results/round-one?domainKey=fintech_ecommerce

### Round One Status (Admin)
GET /api/results/round-one/status

## Judge APIs

### Judge Assignments
GET /api/allocations/me

### Submit Score
POST /api/scores
Body:
{
  "teamId": "TEAM-001",
  "domainKey": "fintech_ecommerce",
  "problemIdentification": 12,
  "innovationCreativity": 18,
  "feasibilityPracticality": 16,
  "marketImpactPotential": 12,
  "technologyDomainRelevance": 14,
  "pitchDeliveryQA": 13,
  "bonus": 4
}

### List My Scores
GET /api/scores/my?domainKey=fintech_ecommerce

## Round Two APIs

### Create Round 2 Judges (Admin)
POST /api/judges/bulk
Body (array):
[
  { "name": "Round 2 Judge 01", "judgeId": "JDG-011", "judgeType": "External" },
  { "name": "Round 2 Judge 02", "judgeId": "JDG-012", "judgeType": "External" },
  { "name": "Round 2 Judge 03", "judgeId": "JDG-013", "judgeType": "External" }
]

### Setup Round 2 (Admin)
POST /api/round-two/setup
Body:
{
  "judgeIds": ["JDG-011", "JDG-012", "JDG-013"]
}

Response: Allocates top 3 teams from each domain (15 total) to 3 judges.

### Submit Round 2 Score (Judge)
POST /api/scores/round-two
Body:
{
  "teamId": "FIN-001",
  "problemIdentification": 12,
  "innovationCreativity": 18,
  "feasibilityPracticality": 16,
  "marketImpactPotential": 14,
  "technologyDomainRelevance": 13,
  "pitchDeliveryQA": 14,
  "bonus": 3
}

### Bulk Submit Round 2 Scores (Judge)
POST /api/scores/round-two/bulk
Body (array or object):
[
  { "teamId": "FIN-001", "problemIdentification": 12, "innovationCreativity": 18, ... },
  { "teamId": "HEA-001", "problemIdentification": 11, "innovationCreativity": 17, ... }
]

### List My Round 2 Scores (Judge)
GET /api/scores/my/round-two

### List Round 2 Team Scores (Admin)
GET /api/scores/round-two/teams

### Round 2 Allocations (Admin)
GET /api/round-two/allocations
GET /api/round-two/allocations?judgeId=JDG-001

### Round 2 Allocations (Judge)
GET /api/round-two/allocations

### Calculate Round 2 Results (Admin)
POST /api/round-two/calculate

Averages each judge's total per team, ranks all teams together (no domain separation).
Tie-breakers: Innovation & Creativity, then Market/Impact Potential. Returns top 3.

### List Round 2 Results (Admin)
GET /api/round-two/results

Top 3 teams overall advance to Round 3.

## Domain Keys
- fintech_ecommerce
- health_biotech
- agritech_rural
- sustainable_smart_cities
- skills_edtech
