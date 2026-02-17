# Scoring System Backend

Backend API for admin allocations and judge scoring with Express and MongoDB.

## Features
- Admin bootstrap and judge management
- Team management and automatic domain-wise allocation
- Judge login and scoring per assigned team
- Five domain-wise score collections

## Domains
1. Fintech and E-commerce
2. Health and BioTech
3. Agri-Tech and Rural Empowerment
4. Sustainable solutions and smart cities
5. Skills and Edtech

## Setup
1. Copy .env.example to .env and update values.
2. Install dependencies.
3. Start the server.

The server listens on PORT (default 4000).

## API Docs
See API_TESTING.md for Postman-ready JSON bodies and endpoints.

## Bulk Seed Data
See BULK_DATA.md for 10 judges, 50 teams (10 per domain), domain assignments, and score payloads.
