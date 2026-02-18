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

Response returns top 3 ranked teams per domain based on:
1) Total score sum
2) Innovation & Creativity sum (tie-breaker)
3) Market/Impact Potential sum (tie-breaker)

### List Round One Results (Admin)
GET /api/results/round-one

Returns top 3 teams per domain.

Filter by domain:
GET /api/results/round-one?domainKey=fintech_ecommerce

Returns top 3 teams for the specified domain.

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
## Selective Allocation APIs (for Sustainable Solutions and Smart Cities)

### Setup Selective Allocation (Admin)
POST /api/selective-allocations
Body:
{
  "domainKey": "sustainable_smart_cities",
  "slot1Teams": ["TEAM-001", "TEAM-002", "TEAM-003", "TEAM-004", "TEAM-005", "TEAM-006", "TEAM-007", "TEAM-008", "TEAM-009", "TEAM-010"],
  "slot1Judges": ["JDG-001", "JDG-002", "JDG-003"],
  "slot2Judges": ["JDG-004"]
}

Description:
- Slot 1: Multiple judges (JDG-001, JDG-002, JDG-003) will ALL score the SAME 10 teams (TEAM-001 to TEAM-010)
- Slot 2: Remaining teams will be distributed to JDG-004 (or multiple judges in round-robin)
- Each judge in Slot 1 will score all 10 teams individually
- Final score for Slot 1 teams = Average of all judges' scores
- Slot 2 teams are scored normally (one judge per team)

Response:
{
  "message": "Selective allocation setup complete",
  "slot1": {
    "judges": 3,
    "teams": 10,
    "totalAllocations": 30  // 3 judges × 10 teams
  },
  "slot2": {
    "judges": 1,
    "teams": 5,  // remaining teams
    "totalAllocations": 5
  }
}

### Get Selective Allocation Details (Admin/Judge)
GET /api/selective-allocations/:domainKey

Example:
GET /api/selective-allocations/sustainable_smart_cities

Response:
[
  {
    "_id": "...",
    "domainKey": "sustainable_smart_cities",
    "slot": 1,
    "judges": [
      { "_id": "...", "name": "Judge One", "judgeId": "JDG-001" },
      { "_id": "...", "name": "Judge Two", "judgeId": "JDG-002" },
      { "_id": "...", "name": "Judge Three", "judgeId": "JDG-003" }
    ],
    "teams": [
      { "_id": "...", "name": "Team Alpha", "teamId": "TEAM-001", "problemStatement": "..." },
      ...
    ],
    "isActive": true,
    "createdAt": "2026-02-18T10:00:00.000Z"
  },
  {
    "_id": "...",
    "domainKey": "sustainable_smart_cities",
    "slot": 2,
    "judges": [
      { "_id": "...", "name": "Judge Four", "judgeId": "JDG-004" }
    ],
    "teams": [
      { "_id": "...", "name": "Team Beta", "teamId": "TEAM-011", "problemStatement": "..." },
      ...
    ],
    "isActive": true,
    "createdAt": "2026-02-18T10:00:00.000Z"
  }
]

### Get Slot 1 Averaged Scores (Admin)
GET /api/selective-allocations/:domainKey/slot1/scores

Example:
GET /api/selective-allocations/sustainable_smart_cities/slot1/scores

Description:
- Returns averaged scores for all Slot 1 teams
- Average is calculated by summing all judges' scores and dividing by total number of judges
- Shows individual scores from each judge
- Indicates status: "complete" (all judges scored) or "partial" (some judges scored) or "pending" (no scores yet)

Response:
{
  "domainKey": "sustainable_smart_cities",
  "slot": 1,
  "judges": [
    { "_id": "...", "name": "Judge One", "judgeId": "JDG-001" },
    { "_id": "...", "name": "Judge Two", "judgeId": "JDG-002" },
    { "_id": "...", "name": "Judge Three", "judgeId": "JDG-003" }
  ],
  "teamScores": [
    {
      "team": {
        "_id": "...",
        "name": "Team Alpha",
        "teamId": "TEAM-001",
        "problemStatement": "Smart waste management"
      },
      "averageScore": 85.67,
      "scoresCount": 3,
      "judgesScored": 3,
      "totalJudges": 3,
      "status": "complete",
      "individualScores": [
        { "judge": "Judge One", "judgeId": "JDG-001", "total": 87 },
        { "judge": "Judge Two", "judgeId": "JDG-002", "total": 84 },
        { "judge": "Judge Three", "judgeId": "JDG-003", "total": 86 }
      ]
    },
    {
      "team": {
        "_id": "...",
        "name": "Team Beta",
        "teamId": "TEAM-002",
        "problemStatement": "Green energy solutions"
      },
      "averageScore": 82.33,
      "scoresCount": 2,
      "judgesScored": 2,
      "totalJudges": 3,
      "status": "partial",
      "individualScores": [
        { "judge": "Judge One", "judgeId": "JDG-001", "total": 80 },
        { "judge": "Judge Two", "judgeId": "JDG-002", "total": 85 }
      ]
    }
  ]
}

### Delete Selective Allocation (Admin)
DELETE /api/selective-allocations/:domainKey

Example:
DELETE /api/selective-allocations/sustainable_smart_cities

Response:
{
  "message": "Selective allocation deleted",
  "deletedCount": 2  // Slot 1 and Slot 2
}

## Workflow for Selective Allocation

1. **Create Judges** (if not already created)
   POST /api/judges/bulk with all judges

2. **Create Teams** (if not already created)
   POST /api/teams/bulk with all teams for the domain

3. **Setup Selective Allocation**
   POST /api/selective-allocations
   - Specify domain key
   - Select 10 teams for Slot 1 (teamId values)
   - Assign multiple judges to Slot 1 (judgeId values)
   - Assign judge(s) to Slot 2 (judgeId values)

4. **Judges Score Teams**
   - Slot 1 judges: Each judge scores all 10 teams using POST /api/scores
   - Slot 2 judge: Scores assigned teams using POST /api/scores

5. **View Averaged Scores**
   GET /api/selective-allocations/sustainable_smart_cities/slot1/scores
   - See averaged scores for Slot 1 teams
   - See individual scores from each judge

6. **View Results**
   GET /api/results/round-one?domainKey=sustainable_smart_cities
   - Slot 1 teams will show averaged scores
   - Slot 2 teams will show individual scores
## Complete Example: Sustainable Solutions Domain with Selective Allocation

```bash
# Step 1: Create judges for this domain
POST /api/judges/bulk
[
  { "name": "Dr. Smith", "judgeId": "SSC-JDG-001", "judgeType": "Internal" },
  { "name": "Prof. Johnson", "judgeId": "SSC-JDG-002", "judgeType": "Internal" },
  { "name": "Dr. Williams", "judgeId": "SSC-JDG-003", "judgeType": "Internal" },
  { "name": "Judge Brown", "judgeId": "SSC-JDG-004", "judgeType": "External" }
]

# Step 2: Create teams (15 teams in total for this domain)
POST /api/teams/bulk
[
  { "name": "EcoCity Innovators", "teamId": "SSC-001", "domainKey": "sustainable_smart_cities", "problemStatement": "Urban waste management", "ideaDescription": "AI-powered waste sorting" },
  { "name": "Green Transport", "teamId": "SSC-002", "domainKey": "sustainable_smart_cities", "problemStatement": "Traffic congestion", "ideaDescription": "Smart traffic optimization" },
  ...
]

# Step 3: Setup selective allocation
POST /api/selective-allocations
{
  "domainKey": "sustainable_smart_cities",
  "slot1Teams": ["SSC-001", "SSC-002", "SSC-003", "SSC-004", "SSC-005", "SSC-006", "SSC-007", "SSC-008", "SSC-009", "SSC-010"],
  "slot1Judges": ["SSC-JDG-001", "SSC-JDG-002", "SSC-JDG-003"],
  "slot2Judges": ["SSC-JDG-004"]
}

# Response:
# {
#   "message": "Selective allocation setup complete",
#   "slot1": { "judges": 3, "teams": 10, "totalAllocations": 30 },
#   "slot2": { "judges": 1, "teams": 5, "totalAllocations": 5 }
# }

# Step 4: Judges score teams
# Each Slot 1 judge scores all 10 teams
# Slot 2 judge scores assigned 5 teams

# Step 5: View averaged scores
GET /api/selective-allocations/sustainable_smart_cities/slot1/scores

# Step 6: Calculate and view final results
POST /api/results/round-one
GET /api/results/round-one?domainKey=sustainable_smart_cities
```

## Key Points for Selective Allocation

1. **Slot 1 Teams are scored by ALL Slot 1 judges**
   - Each judge individually scores each of the 10 teams
   - Creates 30 total score records (3 judges × 10 teams)

2. **Final score for Slot 1 teams = Average of all judges' scores**
   - Example: Team SSC-001 gets scores 95, 88, 102 from 3 judges
   - Average = (95 + 88 + 102) / 3 = 95.00
   - This averaged score is used for rankings

3. **Slot 2 teams work normally**
   - Each team is assigned to one judge
   - Standard one-to-one scoring

4. **Rankings combine both slots**
   - All teams are ranked together in the domain
   - Slot 1 teams use averaged scores
   - Slot 2 teams use individual scores
