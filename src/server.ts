import express from 'express';
import path from 'node:path';
import { Home } from './views/Home';

import { render } from './lib/render';

const app = express();
const port = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  render(res, Home);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
