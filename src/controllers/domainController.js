const { DOMAINS } = require("../config/constants");

const listDomains = async (req, res) => res.json(DOMAINS);

module.exports = {
  listDomains
};
