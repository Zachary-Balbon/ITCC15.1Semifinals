const http = require('http');
const mongoose = require('mongoose');
const pkg = require('./package.json');

const dbUrl = process.env.DATABASE_URL || 'mongodb://db:27017/myapp';
mongoose.connect(dbUrl);

const Visit = mongoose.model('Visit', { date: Date });

const server = http.createServer(async (req, res) => {
  await new Visit({ date: new Date() }).save();

  const count = await Visit.countDocuments();

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <h1>Developer: [Your Name]</h1>
    <p>App Version: ${pkg.version}</p>
    <p>Database Status: Connected</p>
    <p>Total Page Visits in DB: <strong>${count}</strong></p>
    <p><em>Refresh the page to test CRUD (Create/Read) functionality.</em></p>
  `);
});

server.listen(8080, () => {
  console.log(`Server v${pkg.version} running at http://localhost:8080/`);
});