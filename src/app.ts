import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/api/projects', (req, res) => {
  res.json([]); // production-ready for project list
});

app.listen(4000, () => {
  console.log('API server running on http://localhost:4000');
});

export default app;