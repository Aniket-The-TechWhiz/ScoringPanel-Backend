const DOMAIN_KEYS = {
  FINTECH_ECOMMERCE: "fintech_ecommerce",
  HEALTH_BIOTECH: "health_biotech",
  AGRITECH_RURAL: "agritech_rural",
  SUSTAINABLE_SMART_CITIES: "sustainable_smart_cities",
  SKILLS_EDTECH: "skills_edtech"
};

const DOMAINS = [
  {
    key: DOMAIN_KEYS.FINTECH_ECOMMERCE,
    name: "Fintech and E-commerce"
  },
  {
    key: DOMAIN_KEYS.HEALTH_BIOTECH,
    name: "Health and BioTech"
  },
  {
    key: DOMAIN_KEYS.AGRITECH_RURAL,
    name: "Agri-Tech and Rural Empowerment"
  },
  {
    key: DOMAIN_KEYS.SUSTAINABLE_SMART_CITIES,
    name: "Sustainable solutions and smart cities"
  },
  {
    key: DOMAIN_KEYS.SKILLS_EDTECH,
    name: "Skills and Edtech"
  }
];

const SCORE_WEIGHTS = {
  problemIdentification: 15,
  innovationCreativity: 20,
  feasibilityPracticality: 20,
  marketImpactPotential: 15,
  technologyDomainRelevance: 15,
  pitchDeliveryQA: 15,
  bonus: 5
};

module.exports = {
  DOMAIN_KEYS,
  DOMAINS,
  SCORE_WEIGHTS
};
