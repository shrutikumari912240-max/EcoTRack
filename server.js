// Entry point: node server.js
const app = require('./src/app'), { PORT } = require('./src/config');
app.listen(PORT, () => console.log('EcoTrack running at http://localhost:' + PORT));
