// Central configuration (environment variables with safe defaults).
const path = require('path');
module.exports = {
  PORT: process.env.PORT || 3000,
  PASSWORD: process.env.ECOTRACK_PASSWORD || 'EcoTrack@123', // change in production
  DB_FILE: process.env.ECOTRACK_DB || path.join(__dirname, '..', 'data', 'db.json'),
  RESOURCES: ['records', 'surveys', 'drives'],
  ROLES: ['Admin', 'Volunteer'],
  MAX_ITEMS: 5000,
  SESSION_TTL: 8 * 3600 * 1000
};
